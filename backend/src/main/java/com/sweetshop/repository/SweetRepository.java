package com.sweetshop.repository;

import com.sweetshop.model.Sweet;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface SweetRepository extends MongoRepository<Sweet, String>, SweetRepositoryCustom {
    List<Sweet> findByNameContainingIgnoreCase(String name);
    
    List<Sweet> findByCategory(String category);
}
