package com.sweetshop.config;

import com.sweetshop.model.Sweet;
import com.sweetshop.model.User;
import com.sweetshop.repository.SweetRepository;
import com.sweetshop.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class DataInitializer implements CommandLineRunner {
    
    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private SweetRepository sweetRepository;
    
    @Autowired
    private PasswordEncoder passwordEncoder;
    
    @Override
    public void run(String... args) throws Exception {
        // Initialize admin user if not exists
        if (!userRepository.existsByEmail("admin@sweetshop.com")) {
            User admin = new User();
            admin.setEmail("admin@sweetshop.com");
            admin.setPassword(passwordEncoder.encode("admin123"));
            admin.setName("Admin User");
            admin.setRole(User.Role.ADMIN);
            userRepository.save(admin);
        }
        
        // Initialize regular user if not exists
        if (!userRepository.existsByEmail("user@sweetshop.com")) {
            User user = new User();
            user.setEmail("user@sweetshop.com");
            user.setPassword(passwordEncoder.encode("user123"));
            user.setName("John Doe");
            user.setRole(User.Role.USER);
            userRepository.save(user);
        }
        
        // Initialize sample sweets if database is empty
        if (sweetRepository.count() == 0) {
            sweetRepository.save(new Sweet(null, "Chocolate Truffles", "Chocolate", 12.99, 25, 
                "Luxurious dark chocolate truffles with a smooth ganache center", null));
            sweetRepository.save(new Sweet(null, "Gummy Bears", "Gummies", 4.99, 100, 
                "Classic fruity gummy bears in assorted flavors", null));
            sweetRepository.save(new Sweet(null, "Butterscotch Candies", "Hard Candy", 3.49, 80, 
                "Traditional butterscotch hard candies with rich buttery flavor", null));
            sweetRepository.save(new Sweet(null, "Salted Caramels", "Caramels", 8.99, 40, 
                "Handcrafted caramels with a touch of sea salt", null));
            sweetRepository.save(new Sweet(null, "Rainbow Lollipops", "Lollipops", 2.99, 60, 
                "Colorful spiral lollipops with mixed fruit flavors", null));
            sweetRepository.save(new Sweet(null, "Peppermint Drops", "Mints", 3.99, 90, 
                "Refreshing peppermint drops for fresh breath", null));
            sweetRepository.save(new Sweet(null, "Milk Chocolate Bar", "Chocolate", 5.99, 50, 
                "Creamy milk chocolate bar made with premium cocoa", null));
            sweetRepository.save(new Sweet(null, "Sour Worms", "Gummies", 4.49, 75, 
                "Tangy sour gummy worms with sugar coating", null));
            sweetRepository.save(new Sweet(null, "Honey Caramels", "Caramels", 9.49, 0, 
                "Sweet caramels infused with pure wildflower honey", null));
        }
    }
}

