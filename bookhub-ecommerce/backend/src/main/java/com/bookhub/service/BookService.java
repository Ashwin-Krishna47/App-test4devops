package com.bookhub.service;
import com.bookhub.dto.BookDTO;
import com.bookhub.entity.*;
import com.bookhub.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class BookService {
    private final BookRepository bookRepository;
    private final CategoryRepository categoryRepository;
    
    public List<BookDTO> getAllBooks() {
        return bookRepository.findByActiveTrue().stream().map(this::convertToDTO).collect(Collectors.toList());
    }
    
    public BookDTO getBookById(Long id) {
        return convertToDTO(bookRepository.findById(id).orElseThrow(() -> new RuntimeException("Book not found")));
    }
    
    public List<BookDTO> searchBooks(String keyword) {
        return bookRepository.searchBooks(keyword).stream().map(this::convertToDTO).collect(Collectors.toList());
    }
    
    @Transactional
    public BookDTO createBook(BookDTO dto) {
        Category category = categoryRepository.findById(dto.getCategoryId())
                .orElseThrow(() -> new RuntimeException("Category not found"));
        Book book = Book.builder().title(dto.getTitle()).author(dto.getAuthor()).isbn(dto.getIsbn())
                .description(dto.getDescription()).price(dto.getPrice()).stockQuantity(dto.getStockQuantity())
                .imageUrl(dto.getImageUrl()).category(category).active(true).build();
        return convertToDTO(bookRepository.save(book));
    }
    
    private BookDTO convertToDTO(Book book) {
        BookDTO dto = new BookDTO();
        dto.setId(book.getId());
        dto.setTitle(book.getTitle());
        dto.setAuthor(book.getAuthor());
        dto.setIsbn(book.getIsbn());
        dto.setDescription(book.getDescription());
        dto.setPrice(book.getPrice());
        dto.setStockQuantity(book.getStockQuantity());
        dto.setImageUrl(book.getImageUrl());
        dto.setCategoryId(book.getCategory().getId());
        dto.setCategoryName(book.getCategory().getName());
        dto.setActive(book.getActive());
        return dto;
    }
}