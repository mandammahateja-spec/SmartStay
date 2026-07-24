package com.smartstay.room;

import com.smartstay.common.PagedResponse;
import com.smartstay.common.exception.DuplicateResourceException;
import com.smartstay.common.exception.ResourceNotFoundException;
import com.smartstay.room.dto.CreateRoomRequest;
import com.smartstay.room.dto.RoomDto;
import com.smartstay.room.dto.UpdateRoomRequest;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.HashSet;

@Service
@RequiredArgsConstructor
public class RoomServiceImpl implements RoomService {

    private final RoomRepository roomRepository;

    @Override
    @Transactional(readOnly = true)
    public PagedResponse<RoomDto> getAllRooms(Pageable pageable, boolean showInactive) {
        Page<Room> page = showInactive
            ? roomRepository.findAll(pageable)
            : roomRepository.findByIsActiveTrue(pageable);

        return new PagedResponse<>(
                page.getContent().stream().map(this::mapToDto).toList(),
                page.getNumber(),
                page.getSize(),
                page.getTotalElements(),
                page.getTotalPages(),
                page.isLast()
        );
    }

    @Override
    @Transactional(readOnly = true)
    public RoomDto getRoomById(Long id) {
        return mapToDto(findRoomOrThrow(id));
    }

    @Override
    @Transactional
    public RoomDto createRoom(CreateRoomRequest request) {
        if (roomRepository.existsByRoomNumber(request.roomNumber())) {
            throw new DuplicateResourceException("Room number already exists");
        }

        Room room = new Room();
        room.setRoomNumber(request.roomNumber());
        room.setRoomTypes(new HashSet<>(request.roomTypes()));
        room.setCost(request.cost());
        room.setCapacity(request.capacity());
        room.setDescription(request.description());
        room.setIsActive(true);
        if (request.images() != null) {
            room.setImages(new ArrayList<>(request.images()));
        }

        return mapToDto(roomRepository.save(room));
    }

    @Override
    @Transactional
    public RoomDto updateRoom(Long id, UpdateRoomRequest request) {
        Room room = findRoomOrThrow(id);

        if (request.roomNumber() != null) room.setRoomNumber(request.roomNumber());
        if (request.roomTypes() != null) room.setRoomTypes(new HashSet<>(request.roomTypes()));
        if (request.cost() != null) room.setCost(request.cost());
        if (request.capacity() != null) room.setCapacity(request.capacity());
        if (request.description() != null) room.setDescription(request.description());
        if (request.isActive() != null) room.setIsActive(request.isActive());
        if (request.images() != null) room.setImages(new ArrayList<>(request.images()));

        return mapToDto(roomRepository.save(room));
    }

    @Override
    @Transactional
    public void deleteRoom(Long id) {
        Room room = findRoomOrThrow(id);
        // Soft delete prevents orphaned booking/feedback references
        room.setIsActive(false);
        roomRepository.save(room);
    }

    @Override
    public RoomDto mapToDto(Room room) {
        return new RoomDto(
                room.getId(),
                room.getRoomNumber(),
                room.getRoomTypes(),
                room.getCost(),
                room.getCapacity(),
                room.getDescription(),
                room.getIsActive(),
                room.getImages() != null ? new ArrayList<>(room.getImages()) : new ArrayList<>(),
                room.getCreatedAt()
        );
    }

    private Room findRoomOrThrow(Long id) {
        return roomRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Room not found with id: " + id));
    }
}
