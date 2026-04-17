package com.ecom.Controller;

import java.io.File;
import java.io.IOException;
import java.io.UnsupportedEncodingException;
import java.nio.file.*;
import java.security.Principal;
import java.util.Comparator;
import java.util.List;
import java.util.UUID;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.util.ObjectUtils;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import com.ecom.model.Category;
import com.ecom.model.Product;
import com.ecom.model.UserDtls;
import com.ecom.service.CartService;
import com.ecom.service.CategoryService;
import com.ecom.service.ProductService;
import com.ecom.service.UserService;
import com.ecom.util.CommonUtil;

import io.micrometer.common.util.StringUtils;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpSession;

@Controller
public class homecontroller {

	@Autowired
	private CategoryService categoryService;

	@Autowired
	private ProductService productService;

	@Autowired
	private UserService userService;

	@Autowired
	private CommonUtil commonUtil;

	@Autowired
	private BCryptPasswordEncoder passwordEncoder;

	@Autowired
	private CartService cartService;

	// ================= USER DETAILS =================
	@ModelAttribute
	public void getUserDetails(Principal p, Model m) {
		if (p != null) {
			String email = p.getName();
			UserDtls userDtls = userService.getUserByEmail(email);
			m.addAttribute("user", userDtls);
			Integer countCart = cartService.getCountCart(userDtls.getId());
			m.addAttribute("countCart", countCart);
		}

		List<Category> allActiveCategory = categoryService.getAllActiveCategory();
		m.addAttribute("categorys", allActiveCategory);
	}

	// ================= HOME =================
	@GetMapping("/")
	public String index(Model m) {

		List<Category> allActiveCategory = categoryService.getAllActiveCategory().stream()
				.sorted(Comparator.comparing(Category::getId).reversed())
				.limit(6).toList();

		List<Product> allActiveProducts = productService.getAllActiveProducts("").stream()
				.sorted(Comparator.comparing(Product::getId).reversed())
				.limit(8).toList();

		m.addAttribute("category", allActiveCategory);
		m.addAttribute("products", allActiveProducts);

		return "index";
	}

	// ================= AUTH =================
	@GetMapping("/signin")
	public String login() {
		return "login";
	}

	@GetMapping("/register")
	public String register() {
		return "register";
	}

	// ================= PRODUCTS =================
	@GetMapping("/products")
	public String products(Model m,
	                       @RequestParam(value = "category", defaultValue = "") String category,
	                       @RequestParam(name = "pageNo", defaultValue = "0") Integer pageNo,
	                       @RequestParam(name = "pageSize", defaultValue = "9") Integer pageSize,
	                       @RequestParam(defaultValue = "") String ch) {

		List<Category> categories = categoryService.getAllActiveCategory();
		m.addAttribute("paramValue", category);
		m.addAttribute("categories", categories);

		Page<Product> page;

		if (StringUtils.isEmpty(ch)) {
			page = productService.getAllActiveProductPagination(pageNo, pageSize, category);
		} else {
			page = productService.searchActiveProductPagination(pageNo, pageSize, category, ch);
		}

		List<Product> products = page.getContent();

		m.addAttribute("products", products);
		m.addAttribute("productsSize", products.size());
		m.addAttribute("pageNo", page.getNumber());
		m.addAttribute("pageSize", pageSize);
		m.addAttribute("totalElements", page.getTotalElements());
		m.addAttribute("totalPages", page.getTotalPages());
		m.addAttribute("isFirst", page.isFirst());
		m.addAttribute("isLast", page.isLast());

		return "product";
	}

	@GetMapping("/product/{id}")
	public String product(@PathVariable int id, Model m) {
		Product productById = productService.getProductById(id);
		m.addAttribute("product", productById);
		return "view_product";
	}

	// ================= SAVE USER (🔥 FIXED PART) =================
	@PostMapping("/saveUser")
	public String saveUser(@ModelAttribute UserDtls user,
	                       @RequestParam("img") MultipartFile file,
	                       HttpSession session) throws IOException {

		Boolean existsEmail = userService.existsEmail(user.getEmail());

		if (existsEmail) {
			session.setAttribute("errorMsg", "Email already exist");
		} else {

			String imageName = file.isEmpty() ? "default.jpg" : file.getOriginalFilename();
			user.setProfileImage(imageName);

			UserDtls saveUser = userService.saveUser(user);

			if (!ObjectUtils.isEmpty(saveUser)) {

				if (!file.isEmpty()) {

					// ✅ FIX: dynamic + auto-create folder
					String uploadDir = System.getProperty("user.dir")
							+ "/src/main/resources/static/img/profile_img/";

					File dir = new File(uploadDir);
					if (!dir.exists()) {
						dir.mkdirs(); // create folder
					}

					Path path = Paths.get(uploadDir + file.getOriginalFilename());

					Files.copy(file.getInputStream(), path, StandardCopyOption.REPLACE_EXISTING);
				}

				session.setAttribute("succMsg", "Register successfully");

			} else {
				session.setAttribute("errorMsg", "Something wrong on server");
			}
		}

		return "redirect:/register";
	}

	// ================= FORGOT PASSWORD =================
	@GetMapping("/forgot-password")
	public String showForgotPassword() {
		return "forgot_password";
	}

	@PostMapping("/forgot-password")
	public String processForgotPassword(@RequestParam String email,
	                                    HttpSession session,
	                                    HttpServletRequest request)
			throws UnsupportedEncodingException {

		UserDtls userByEmail = userService.getUserByEmail(email);

		if (ObjectUtils.isEmpty(userByEmail)) {
			session.setAttribute("errorMsg", "Invalid email");
		} else {

			String resetToken = UUID.randomUUID().toString();
			userService.updateUserResetToken(email, resetToken);

			String url = CommonUtil.generateUrl(request)
					+ "/reset-password?token=" + resetToken;

			Boolean sendMail = commonUtil.sendMail(url, email);

			if (sendMail) {
				session.setAttribute("succMsg", "Reset link generated (mail disabled)");
			} else {
				session.setAttribute("errorMsg", "Something went wrong");
			}
		}

		return "redirect:/forgot-password";
	}

	// ================= RESET PASSWORD =================
	@GetMapping("/reset-password")
	public String showResetPassword(@RequestParam String token, Model m) {

		UserDtls userByToken = userService.getUserByToken(token);

		if (userByToken == null) {
			m.addAttribute("msg", "Invalid or expired link");
			return "message";
		}

		m.addAttribute("token", token);
		return "reset_password";
	}

	@PostMapping("/reset-password")
	public String resetPassword(@RequestParam String token,
	                            @RequestParam String password,
	                            Model m) {

		UserDtls userByToken = userService.getUserByToken(token);

		if (userByToken == null) {
			m.addAttribute("errorMsg", "Invalid or expired link");
			return "message";
		}

		userByToken.setPassword(passwordEncoder.encode(password));
		userByToken.setResetToken(null);
		userService.updateUser(userByToken);

		m.addAttribute("msg", "Password changed successfully");

		return "message";
	}

	// ================= SEARCH =================
	@GetMapping("/search")
	public String searchProduct(@RequestParam String ch, Model m) {

		List<Product> searchProducts = productService.searchProduct(ch);
		m.addAttribute("products", searchProducts);

		List<Category> categories = categoryService.getAllActiveCategory();
		m.addAttribute("categories", categories);

		return "product";
	}
}