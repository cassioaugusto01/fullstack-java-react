package com.fullstack.productservice.domain.mapper;

import com.fullstack.productservice.domain.dto.ProductRequestDTO;
import com.fullstack.productservice.domain.dto.ProductResponseDTO;
import com.fullstack.productservice.domain.model.Product;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

/**
 * Product Mapper
 */
@Mapper(componentModel = "spring")
public interface ProductMapper {

    @Mapping(target = "id", ignore = true)
    @Mapping(target = "active", ignore = true)
    @Mapping(target = "createdAt", ignore = true)
    @Mapping(target = "updatedAt", ignore = true)
    Product toEntity(ProductRequestDTO dto);

    ProductResponseDTO toResponseDTO(Product product);
}

