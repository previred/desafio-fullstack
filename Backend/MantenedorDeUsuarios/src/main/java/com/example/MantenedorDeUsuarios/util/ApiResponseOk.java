package com.example.MantenedorDeUsuarios.util;

public class ApiResponseOk {
    private String status;

    public ApiResponseOk(String status) {
        this.status = status;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }
}