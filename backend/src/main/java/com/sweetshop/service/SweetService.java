package com.sweetshop.service;

import com.sweetshop.dto.PurchaseRequest;
import com.sweetshop.dto.RestockRequest;
import com.sweetshop.dto.SweetRequest;
import com.sweetshop.dto.SweetResponse;
import com.sweetshop.model.Sweet;
import com.sweetshop.repository.SweetRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class SweetService {
    
    @Autowired
    private SweetRepository sweetRepository;
    
    public SweetResponse createSweet(SweetRequest request) {
        Sweet sweet = new Sweet();
        sweet.setName(request.getName());
        sweet.setCategory(request.getCategory());
        sweet.setPrice(request.getPrice());
        sweet.setQuantity(request.getQuantity());
        sweet.setDescription(request.getDescription());
        sweet.setImageUrl(request.getImageUrl());
        
        sweet = sweetRepository.save(sweet);
        return SweetResponse.fromEntity(sweet);
    }
    
    public List<SweetResponse> getAllSweets() {
        return sweetRepository.findAll().stream()
            .map(SweetResponse::fromEntity)
            .collect(Collectors.toList());
    }
    
    public List<SweetResponse> searchSweets(String name, String category, Double minPrice, Double maxPrice) {
        return sweetRepository.searchSweets(name, category, minPrice, maxPrice).stream()
            .map(SweetResponse::fromEntity)
            .collect(Collectors.toList());
    }
    
    public SweetResponse getSweetById(String id) {
        Sweet sweet = sweetRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Sweet not found with id: " + id));
        return SweetResponse.fromEntity(sweet);
    }
    
    public SweetResponse updateSweet(String id, SweetRequest request) {
        Sweet sweet = sweetRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Sweet not found with id: " + id));
        
        sweet.setName(request.getName());
        sweet.setCategory(request.getCategory());
        sweet.setPrice(request.getPrice());
        sweet.setQuantity(request.getQuantity());
        sweet.setDescription(request.getDescription());
        sweet.setImageUrl(request.getImageUrl());
        
        sweet = sweetRepository.save(sweet);
        return SweetResponse.fromEntity(sweet);
    }
    
    public void deleteSweet(String id) {
        if (!sweetRepository.existsById(id)) {
            throw new RuntimeException("Sweet not found with id: " + id);
        }
        sweetRepository.deleteById(id);
    }
    
    public SweetResponse purchaseSweet(String id, PurchaseRequest request) {
        Sweet sweet = sweetRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Sweet not found with id: " + id));
        
        if (sweet.getQuantity() < request.getQuantity()) {
            throw new RuntimeException("Insufficient stock. Available: " + sweet.getQuantity());
        }
        
        sweet.setQuantity(sweet.getQuantity() - request.getQuantity());
        sweet = sweetRepository.save(sweet);
        return SweetResponse.fromEntity(sweet);
    }
    
    public SweetResponse restockSweet(String id, RestockRequest request) {
        Sweet sweet = sweetRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Sweet not found with id: " + id));
        
        sweet.setQuantity(sweet.getQuantity() + request.getQuantity());
        sweet = sweetRepository.save(sweet);
        return SweetResponse.fromEntity(sweet);
    }
}

