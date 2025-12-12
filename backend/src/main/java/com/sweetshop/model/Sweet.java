package com.sweetshop.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Document(collection = "sweets")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Sweet {
    @Id
    private String id;
    
    private String name;
    
    private String category;
    
    private Double price;
    
    private Integer quantity;
    
    private String description;
    
    private String imageUrl;
}
