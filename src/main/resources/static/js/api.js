/**
 * Handles REST API communication with Spring Boot controller
 */

const ApiService = {
    baseUrl: '/api/data-pribadi',

    /**
     * Fetch all records, optionally filtered by NIK and/or Nama
     */
    getAll(nik = '', nama = '', successCallback, errorCallback) {
        let url = this.baseUrl;
        let params = [];
        if (nik) params.push(`nik=${encodeURIComponent(nik)}`);
        if (nama) params.push(`nama=${encodeURIComponent(nama)}`);
        
        if (params.length > 0) {
            url += `?${params.join('&')}`;
        }

        $.ajax({
            url: url,
            method: 'GET',
            dataType: 'json',
            success: successCallback,
            error: errorCallback
        });
    },

    /**
     * Fetch detail of a single record by NIK
     */
    getOne(nik, successCallback, errorCallback) {
        $.ajax({
            url: `${this.baseUrl}/${nik}`,
            method: 'GET',
            dataType: 'json',
            success: successCallback,
            error: errorCallback
        });
    },

    /**
     * Create a new data pribadi entry
     */
    create(data, successCallback, errorCallback) {
        $.ajax({
            url: this.baseUrl,
            method: 'POST',
            contentType: 'application/json',
            data: JSON.stringify(data),
            dataType: 'json',
            success: successCallback,
            error: errorCallback
        });
    },

    /**
     * Update an existing data pribadi entry
     */
    update(nik, data, successCallback, errorCallback) {
        $.ajax({
            url: `${this.baseUrl}/${nik}`,
            method: 'PUT',
            contentType: 'application/json',
            data: JSON.stringify(data),
            dataType: 'json',
            success: successCallback,
            error: errorCallback
        });
    },

    /**
     * Delete a record by NIK
     */
    delete(nik, successCallback, errorCallback) {
        $.ajax({
            url: `${this.baseUrl}/${nik}`,
            method: 'DELETE',
            success: successCallback,
            error: errorCallback
        });
    }
};
