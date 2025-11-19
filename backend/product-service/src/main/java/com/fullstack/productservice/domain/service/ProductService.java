package com.fullstack.productservice.domain.service;

import com.fullstack.productservice.domain.dto.ProductRequestDTO;
import com.fullstack.productservice.domain.dto.ProductResponseDTO;
import com.fullstack.productservice.domain.exception.ProductNotFoundException;
import com.fullstack.productservice.domain.mapper.ProductMapper;
import com.fullstack.productservice.domain.model.Product;
import com.fullstack.productservice.domain.repository.ProductRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

/**
 * Product Service
 * 
 * Camada de serviço seguindo os mesmos princípios de Clean Code.
 */
@Service
@RequiredArgsConstructor
@Slf4j
@Transactional
public class ProductService {

    private final ProductRepository productRepository;
    private final ProductMapper productMapper;

    public ProductResponseDTO createProduct(ProductRequestDTO productRequestDTO) {
        log.info("Creating product: {}", productRequestDTO.getName());

        Product product = productMapper.toEntity(productRequestDTO);
        product.setActive(true);

        Product savedProduct = productRepository.save(product);
        log.info("Product created successfully with id: {}", savedProduct.getId());

        return productMapper.toResponseDTO(savedProduct);
    }

    @Transactional(readOnly = true)
    public ProductResponseDTO getProductById(Long id) {
        log.debug("Fetching product with id: {}", id);
        Product product = findProductById(id);
        return productMapper.toResponseDTO(product);
    }

    @Transactional(readOnly = true)
    public List<ProductResponseDTO> getAllProducts() {
        log.debug("Fetching all active products");
        return productRepository.findByActiveTrue().stream()
                .map(productMapper::toResponseDTO)
                .collect(Collectors.toList());
    }

    public ProductResponseDTO updateProduct(Long id, ProductRequestDTO productRequestDTO) {
        log.info("Updating product with id: {}", id);

        Product product = findProductById(id);
        product.setName(productRequestDTO.getName());
        product.setDescription(productRequestDTO.getDescription());
        product.setPrice(productRequestDTO.getPrice());
        product.setStock(productRequestDTO.getStock());

        Product updatedProduct = productRepository.save(product);
        log.info("Product updated successfully with id: {}", updatedProduct.getId());

        return productMapper.toResponseDTO(updatedProduct);
    }

    public void deleteProduct(Long id) {
        log.info("Deactivating product with id: {}", id);
        Product product = findProductById(id);
        product.setActive(false);
        productRepository.save(product);
        log.info("Product deactivated successfully with id: {}", id);
    }

    private Product findProductById(Long id) {
        return productRepository.findById(id)
                .orElseThrow(() -> new ProductNotFoundException("Product not found with id: " + id));
    }
}

