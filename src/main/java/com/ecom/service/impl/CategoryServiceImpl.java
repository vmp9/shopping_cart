package com.ecom.service.impl;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.util.ObjectUtils;

import com.ecom.model.Category;
import com.ecom.repository.CategoryRepositry;
import com.ecom.service.CategoryService;

@Service
public class CategoryServiceImpl  implements CategoryService{
    @Autowired
    private CategoryRepositry categoryRepositry;
    
    @Override
    public Category saveCategory(Category category){
        return categoryRepositry.save(category);
    }
    


    @Override
    public Boolean existCategory(String name){
        return categoryRepositry.existsByName(name);
    }


    @Override
    public List<Category> getAllCategory(){
        return categoryRepositry.findAll();
    }

    @Override
    public Boolean deleteCategory(int id) {
		Category category = categoryRepositry.findById(id).orElse(null);

		if (!ObjectUtils.isEmpty(category)) {
			categoryRepositry.delete(category);
			return true;
		}
		return false;
	}
    @Override
	public Category getCategoryById(int id) {
		Category category = categoryRepositry.findById(id).orElse(null);
		return category;
	}

    @Override
	public List<Category> getAllActiveCategory(){
		List<Category> categories = categoryRepositry.findByIsActiveTrue();
		return categories;
	}

    @Override
	public Page<Category> getAllCategorPagination(Integer pageNo, Integer pageSize) {
		Pageable pageable = PageRequest.of(pageNo, pageSize);
		return categoryRepositry.findAll(pageable);

    }
    



}
