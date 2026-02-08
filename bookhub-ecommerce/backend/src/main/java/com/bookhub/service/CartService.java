package com.bookhub.service;
import com.bookhub.dto.CartDTO;
import com.bookhub.entity.*;
import com.bookhub.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.math.BigDecimal;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class CartService {
    private final CartRepository cartRepository;
    private final BookRepository bookRepository;
    private final UserRepository userRepository;
    
    private User getCurrentUser() {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        return userRepository.findByEmail(email).orElseThrow(() -> new RuntimeException("User not found"));
    }
    
    public List<CartDTO> getCart() {
        return cartRepository.findByUser(getCurrentUser()).stream().map(this::convertToDTO).collect(Collectors.toList());
    }
    
    @Transactional
    public CartDTO addToCart(Long bookId, Integer quantity) {
        User user = getCurrentUser();
        Book book = bookRepository.findById(bookId).orElseThrow(() -> new RuntimeException("Book not found"));
        Cart cart = cartRepository.findByUserAndBookId(user, bookId)
                .orElse(Cart.builder().user(user).book(book).quantity(0).build());
        cart.setQuantity(cart.getQuantity() + quantity);
        return convertToDTO(cartRepository.save(cart));
    }
    
    @Transactional
    public void clearCart() {
        cartRepository.deleteByUser(getCurrentUser());
    }
    
    private CartDTO convertToDTO(Cart cart) {
        return CartDTO.builder().id(cart.getId()).bookId(cart.getBook().getId())
                .bookTitle(cart.getBook().getTitle()).bookAuthor(cart.getBook().getAuthor())
                .bookPrice(cart.getBook().getPrice()).imageUrl(cart.getBook().getImageUrl())
                .quantity(cart.getQuantity())
                .subtotal(cart.getBook().getPrice().multiply(BigDecimal.valueOf(cart.getQuantity())))
                .build();
    }
}