package com.smartstay.room;

import com.smartstay.common.PagedResponse;
import com.smartstay.room.dto.CreateRoomRequest;
import com.smartstay.room.dto.RoomDto;
import com.smartstay.room.dto.UpdateRoomRequest;
import org.springframework.data.domain.Pageable;

public interface RoomService {
    PagedResponse<RoomDto> getAllRooms(Pageable pageable, boolean showInactive);
    RoomDto getRoomById(Long id);
    RoomDto createRoom(CreateRoomRequest request);
    RoomDto updateRoom(Long id, UpdateRoomRequest request);
    void deleteRoom(Long id);
    RoomDto mapToDto(Room room);
}
