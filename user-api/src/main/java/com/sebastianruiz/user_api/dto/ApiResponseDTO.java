package com.sebastianruiz.user_api.dto;

import com.fasterxml.jackson.annotation.JsonInclude;
import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
@JsonInclude(JsonInclude.Include.NON_NULL)
public class ApiResponseDTO<T> {
    private String status;
    private String message;
    private int code;
    private T data;

    public static <T> ApiResponseDTO<T> success(String message, int code, T data) {
        return ApiResponseDTO.<T>builder()
                .status("success")
                .message(message)
                .code(code)
                .data(data)
                .build();
    }

    public static <T> ApiResponseDTO<T> error(String message, int code) {
        return ApiResponseDTO.<T>builder()
                .status("error")
                .message(message)
                .code(code)
                .build();
    }
}