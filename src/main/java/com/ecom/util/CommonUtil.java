package com.ecom.util;

import java.security.Principal;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;

import com.ecom.model.ProductOrder;
import com.ecom.model.UserDtls;
import com.ecom.service.UserService;

import jakarta.servlet.http.HttpServletRequest;

@Component
public class CommonUtil {

	// ❌ MailSender removed (since you don't want email now)

	@Autowired
	private UserService userService;

	// ✅ Disabled mail method (safe dummy)
	public Boolean sendMail(String url, String recipientEmail) {
		System.out.println("Mail feature is currently disabled.");
		return true;
	}

	// ✅ Utility method (unchanged)
	public static String generateUrl(HttpServletRequest request) {
		String siteUrl = request.getRequestURL().toString();
		return siteUrl.replace(request.getServletPath(), "");
	}

	// ✅ Disabled order mail method (safe dummy)
	public Boolean sendMailForProductOrder(ProductOrder order, String status) {
		System.out.println("Order mail feature is currently disabled.");
		return true;
	}

	// ✅ Works normally
	public UserDtls getLoggedInUserDetails(Principal p) {
		String email = p.getName();
		UserDtls userDtls = userService.getUserByEmail(email);
		return userDtls;
	}
}