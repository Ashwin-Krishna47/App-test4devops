package com.bookhub.controller;
import com.bookhub.dto.CartDTO;
import com.bookhub.service.CartService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/cart")
@RequiredArgsConstructor
public class CartController {
    private final CartService cartService;
    
    @GetMapping
    public ResponseEntity<List<CartDTO>> getCart() {
        return ResponseEntity.ok(cartService.getCart());
    }
    
    @PostMapping("/add")
    public ResponseEntity<CartDTO> addToCart(@RequestParam Long bookId, @RequestParam Integer quantity) {
        return ResponseEntity.ok(cartService.addToCart(bookId, quantity));
    }
    
    @DeleteMapping("/clear")
    public ResponseEntity<Void> clearCart() {
        cartService.clearCart();
        return ResponseEntity.noContent().build();
    }
}