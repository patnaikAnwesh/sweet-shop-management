package com.sweetshop.dto;

import com.sweetshop.model.Sweet;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class SweetResponse {
    private String id;
    private String name;
    private String category;
    private Double price;
    private Integer quantity;
    private String description;
    private String imageUrl;
    
    public static SweetResponse fromEntity(Sweet sweet) {
        return new SweetResponse(
            sweet.getId(),
            sweet.getName(),
            sweet.getCategory(),
            sweet.getPrice(),
            sweet.getQuantity(),
            sweet.getDescription(),
            sweet.getImageUrl()
        );
    }
}

