package com.sweetshop.repository;

import com.sweetshop.model.Sweet;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.mongodb.core.MongoTemplate;
import org.springframework.data.mongodb.core.query.Criteria;
import org.springframework.data.mongodb.core.query.Query;
import org.springframework.stereotype.Repository;

import java.util.ArrayList;
import java.util.List;

@Repository
public class SweetRepositoryImpl implements SweetRepositoryCustom {
    
    @Autowired
    private MongoTemplate mongoTemplate;
    
    @Override
    public List<Sweet> searchSweets(String name, String category, Double minPrice, Double maxPrice) {
        List<Criteria> criteriaList = new ArrayList<>();
        
        if (name != null && !name.isEmpty()) {
            criteriaList.add(Criteria.where("name").regex(name, "i"));
        }
        
        if (category != null && !category.isEmpty()) {
            criteriaList.add(Criteria.where("category").is(category));
        }
        
        if (minPrice != null) {
            criteriaList.add(Criteria.where("price").gte(minPrice));
        }
        
        if (maxPrice != null) {
            criteriaList.add(Criteria.where("price").lte(maxPrice));
        }
        
        Query query = new Query();
        if (!criteriaList.isEmpty()) {
            query.addCriteria(new Criteria().andOperator(criteriaList.toArray(new Criteria[0])));
        }
        
        return mongoTemplate.find(query, Sweet.class);
    }
}

