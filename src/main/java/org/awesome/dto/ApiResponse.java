package org.awesome.dto;

import com.fasterxml.jackson.annotation.JsonInclude;
import org.awesome.game.errors.ErrorKey;
import org.springframework.http.HttpStatus;

import java.util.List;
import java.util.Map;

@JsonInclude(JsonInclude.Include.NON_NULL)
public class ApiResponse {
    private final ApiResponseType apiResponseType;
    private final Map<String, Object> data;
    private final String errorKey;
    private final int statusCode;
    private final String statusText;

    public ApiResponse(Map<String, Object> data, HttpStatus statusCode) {
        this.apiResponseType = ApiResponseType.SUCCESS;
        this.data = data;
        this.errorKey = null;
        this.statusCode = statusCode.value();
        this.statusText = statusCode.getReasonPhrase();
    }

    public ApiResponse(ErrorKey errorKey, HttpStatus statusCode) {
        this(errorKey, null, statusCode);
    }

    public ApiResponse(ErrorKey errorKey, Map<String, Object> data, HttpStatus statusCode) {
        this.apiResponseType = ApiResponseType.ERROR;
        this.data = data;
        this.errorKey = errorKey.getKey();
        this.statusCode = statusCode.value();
        this.statusText = statusCode.getReasonPhrase();
    }

    public ApiResponseType getApiResponseType() {
        return this.apiResponseType;
    }

    public Map<String, Object> getData() {
        return this.data;
    }

    public String getErrorKey() {
        return this.errorKey;
    }

    public int getStatusCode() {
        return this.statusCode;
    }

    public String getStatusText() {
        return statusText;
    }
}