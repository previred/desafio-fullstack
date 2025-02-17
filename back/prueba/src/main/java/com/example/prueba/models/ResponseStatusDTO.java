package com.example.prueba.models;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
public class ResponseStatusDTO {
    @JsonProperty("mensaje")
    private String message;
    @JsonProperty("estado")
    private int status;

    public ResponseStatusDTO(String message, int status) {
        this.message = message;
        this.status = status;
    }
}
