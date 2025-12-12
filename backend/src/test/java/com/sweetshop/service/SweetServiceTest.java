package com.sweetshop.service;

import com.sweetshop.dto.PurchaseRequest;
import com.sweetshop.dto.RestockRequest;
import com.sweetshop.dto.SweetRequest;
import com.sweetshop.model.Sweet;
import com.sweetshop.repository.SweetRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Arrays;
import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class SweetServiceTest {
    
    @Mock
    private SweetRepository sweetRepository;
    
    @InjectMocks
    private SweetService sweetService;
    
    private Sweet testSweet;
    
    @BeforeEach
    void setUp() {
        testSweet = new Sweet();
        testSweet.setId("1");
        testSweet.setName("Chocolate Bar");
        testSweet.setCategory("Chocolate");
        testSweet.setPrice(5.99);
        testSweet.setQuantity(50);
        testSweet.setDescription("Delicious chocolate");
    }
    
    @Test
    void testCreateSweet_Success() {
        // Arrange
        SweetRequest request = new SweetRequest();
        request.setName("New Sweet");
        request.setCategory("Gummies");
        request.setPrice(4.99);
        request.setQuantity(100);
        
        when(sweetRepository.save(any(Sweet.class))).thenReturn(testSweet);
        
        // Act
        var response = sweetService.createSweet(request);
        
        // Assert
        assertNotNull(response);
        verify(sweetRepository, times(1)).save(any(Sweet.class));
    }
    
    @Test
    void testGetAllSweets_Success() {
        // Arrange
        List<Sweet> sweets = Arrays.asList(testSweet);
        when(sweetRepository.findAll()).thenReturn(sweets);
        
        // Act
        var response = sweetService.getAllSweets();
        
        // Assert
        assertNotNull(response);
        assertEquals(1, response.size());
    }
    
    @Test
    void testPurchaseSweet_Success() {
        // Arrange
        PurchaseRequest request = new PurchaseRequest();
        request.setQuantity(5);
        
        when(sweetRepository.findById(anyString())).thenReturn(Optional.of(testSweet));
        when(sweetRepository.save(any(Sweet.class))).thenReturn(testSweet);
        
        // Act
        var response = sweetService.purchaseSweet("1", request);
        
        // Assert
        assertNotNull(response);
        verify(sweetRepository, times(1)).save(any(Sweet.class));
    }
    
    @Test
    void testPurchaseSweet_InsufficientStock() {
        // Arrange
        PurchaseRequest request = new PurchaseRequest();
        request.setQuantity(100); // More than available
        
        when(sweetRepository.findById(anyString())).thenReturn(Optional.of(testSweet));
        
        // Act & Assert
        assertThrows(RuntimeException.class, () -> sweetService.purchaseSweet("1", request));
    }
    
    @Test
    void testRestockSweet_Success() {
        // Arrange
        RestockRequest request = new RestockRequest();
        request.setQuantity(20);
        
        when(sweetRepository.findById(anyString())).thenReturn(Optional.of(testSweet));
        when(sweetRepository.save(any(Sweet.class))).thenReturn(testSweet);
        
        // Act
        var response = sweetService.restockSweet("1", request);
        
        // Assert
        assertNotNull(response);
        verify(sweetRepository, times(1)).save(any(Sweet.class));
    }
    
    @Test
    void testDeleteSweet_Success() {
        // Arrange
        when(sweetRepository.existsById(anyString())).thenReturn(true);
        doNothing().when(sweetRepository).deleteById(anyString());
        
        // Act
        sweetService.deleteSweet("1");
        
        // Assert
        verify(sweetRepository, times(1)).deleteById("1");
    }
}

