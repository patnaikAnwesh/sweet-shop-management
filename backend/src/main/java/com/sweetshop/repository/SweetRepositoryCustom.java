package com.sweetshop.repository;

import com.sweetshop.model.Sweet;

import java.util.List;

public interface SweetRepositoryCustom {
    List<Sweet> searchSweets(String name, String category, Double minPrice, Double maxPrice);
}

