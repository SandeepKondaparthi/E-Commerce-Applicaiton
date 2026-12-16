package com.onestore.service.impl;

import com.onestore.dto.request.AddressRequest;
import com.onestore.dto.response.AddressResponse;
import com.onestore.entity.Address;
import com.onestore.entity.User;
import com.onestore.exception.ResourceNotFoundException;
import com.onestore.repository.AddressRepository;
import com.onestore.security.UserPrincipal;
import com.onestore.service.AddressService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class AddressServiceImpl implements AddressService {

    private final AddressRepository addressRepository;

    @Override
    @Transactional(readOnly = true)
    public List<AddressResponse> getMyAddresses() {
        return addressRepository.findByUserId(currentUserId()).stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional
    public AddressResponse create(AddressRequest request) {
        Long userId = currentUserId();
        User user = new User();
        user.setId(userId);

        if (Boolean.TRUE.equals(request.getIsDefault())) {
            clearDefault(userId);
        }

        Address address = Address.builder()
                .user(user)
                .fullName(request.getFullName())
                .phone(request.getPhone())
                .addressLine1(request.getAddressLine1())
                .addressLine2(request.getAddressLine2())
                .city(request.getCity())
                .state(request.getState())
                .pincode(request.getPincode())
                .isDefault(Boolean.TRUE.equals(request.getIsDefault()))
                .build();

        // First address becomes default
        if (addressRepository.findByUserId(userId).isEmpty()) {
            address.setIsDefault(true);
        }

        return toResponse(addressRepository.save(address));
    }

    @Override
    @Transactional
    public AddressResponse update(Long id, AddressRequest request) {
        Address address = getOwnedAddress(id);
        if (Boolean.TRUE.equals(request.getIsDefault())) {
            clearDefault(currentUserId());
        }
        address.setFullName(request.getFullName());
        address.setPhone(request.getPhone());
        address.setAddressLine1(request.getAddressLine1());
        address.setAddressLine2(request.getAddressLine2());
        address.setCity(request.getCity());
        address.setState(request.getState());
        address.setPincode(request.getPincode());
        if (request.getIsDefault() != null) {
            address.setIsDefault(request.getIsDefault());
        }
        return toResponse(addressRepository.save(address));
    }

    @Override
    @Transactional
    public void delete(Long id) {
        Address address = getOwnedAddress(id);
        addressRepository.delete(address);
    }

    private Address getOwnedAddress(Long id) {
        Address address = addressRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Address", id));
        if (!address.getUser().getId().equals(currentUserId())) {
            throw new ResourceNotFoundException("Address", id);
        }
        return address;
    }

    private void clearDefault(Long userId) {
        addressRepository.findByUserId(userId).forEach(a -> {
            if (Boolean.TRUE.equals(a.getIsDefault())) {
                a.setIsDefault(false);
                addressRepository.save(a);
            }
        });
    }

    private Long currentUserId() {
        UserPrincipal p = (UserPrincipal) SecurityContextHolder.getContext()
                .getAuthentication().getPrincipal();
        return p.getId();
    }

    private AddressResponse toResponse(Address a) {
        return AddressResponse.builder()
                .id(a.getId())
                .fullName(a.getFullName())
                .phone(a.getPhone())
                .addressLine1(a.getAddressLine1())
                .addressLine2(a.getAddressLine2())
                .city(a.getCity())
                .state(a.getState())
                .pincode(a.getPincode())
                .isDefault(a.getIsDefault())
                .build();
    }
}
