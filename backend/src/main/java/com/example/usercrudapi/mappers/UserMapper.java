package com.example.usercrudapi.mappers;

import com.example.usercrudapi.dtos.request.UserCreateDto;
import com.example.usercrudapi.dtos.request.UserUpdateDto;
import com.example.usercrudapi.dtos.response.UserDto;
import com.example.usercrudapi.models.User;
import org.mapstruct.Mapper;
import org.mapstruct.factory.Mappers;


@Mapper(componentModel = "spring")
public interface UserMapper {
    UserMapper INSTANCE = Mappers.getMapper(UserMapper.class);
    UserDto userToUserDto(User user);
    User userCreateDtoToUser(UserCreateDto userCreateDto);
    User userUpdateDtoToUser(UserUpdateDto userUpdateDto);
}
