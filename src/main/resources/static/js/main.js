/**
 * Orchestrates event handlers, state variables, and bootstrap processes
 */

$(document).ready(function () {
    // State variables
    let currentMode = 'add';
    let selectedNik = null;
    let selectedNameForDelete = null;
    let selectedNikForDelete = null;

    UIService.init();

    loadData();

    /**
     * Read inputs and trigger ApiService call to populate table
     */
    function loadData() {
        const nik = $('#search-nik').val().trim();
        const nama = $('#search-nama').val().trim();
        
        UIService.showLoader();

        ApiService.getAll(nik, nama,
            function (data) {
                UIService.renderTable(data);
            },
            function () {
                UIService.showErrorState();
            }
        );
    }

    // CORE DOM EVENT LISTENERS

    // Search click
    $('#btn-search').click(function () {
        loadData();
    });

    // Search input fields keypress (Trigger search on Enter key)
    $('#search-nik, #search-nama').keypress(function (e) {
        if (e.which === 13) {
            e.preventDefault();
            loadData();
        }
    });

    // Add Button Click
    $('#btn-add').click(function () {
        currentMode = 'add';
        selectedNik = null;
        UIService.configureForm('add');
        UIService.switchView('form');
    });

    // Cancel / Back buttons click
    $('#btn-back, #btn-cancel').click(function () {
        UIService.switchView('monitoring');
    });

    // Force input fields for NIK to accept numeric characters only
    $('#input-nik, #search-nik').on('input', function () {
        this.value = this.value.replace(/[^0-9]/g, '');
    });

    // Detail Action Link Click (Delegated)
    $(document).on('click', '.btn-detail', function () {
        const nik = $(this).data('nik');
        ApiService.getOne(nik,
            function (data) {
                currentMode = 'detail';
                UIService.configureForm('detail', data);
                UIService.switchView('form');
            },
            function () {
                UIService.showToast('Gagal memuat data detail.', 'danger');
            }
        );
    });

    // Edit Action Link Click (Delegated)
    $(document).on('click', '.btn-edit', function () {
        const nik = $(this).data('nik');
        ApiService.getOne(nik,
            function (data) {
                currentMode = 'edit';
                selectedNik = nik;
                UIService.configureForm('edit', data);
                UIService.switchView('form');
            },
            function () {
                UIService.showToast('Gagal memuat data edit.', 'danger');
            }
        );
    });

    // Delete Action Link Click (Delegated)
    $(document).on('click', '.btn-delete', function () {
        selectedNikForDelete = $(this).data('nik');
        selectedNameForDelete = $(this).data('nama');
        
        $('#delete-modal-text').text(`Anda yakin menghapus data ${selectedNameForDelete}?`);
        UIService.deleteModal.show();
    });

    // Confirm Delete Action Click (Modal "OK" button)
    $('#btn-delete-confirm').click(function () {
        if (!selectedNikForDelete) return;

        ApiService.delete(selectedNikForDelete,
            function () {
                UIService.showToast(`Data ${selectedNameForDelete} berhasil dihapus.`, 'success');
                UIService.deleteModal.hide();
                loadData();
                selectedNikForDelete = null;
                selectedNameForDelete = null;
            },
            function () {
                UIService.showToast('Gagal menghapus data pribadi.', 'danger');
                UIService.deleteModal.hide();
            }
        );
    });

    // Form submission callback
    $('#data-form').submit(function (e) {
        e.preventDefault();
        Validator.resetValidation();

        // 1. Client-side validation check
        if (!Validator.validateForm()) {
            return false;
        }

        // 2. Assemble payload
        const payload = {
            nik: $('#input-nik').val().trim() ? parseInt($('#input-nik').val().trim(), 10) : null,
            namaLengkap: $('#input-nama').val().trim(),
            jenisKelamin: $('input[name="jenisKelamin"]:checked').val(),
            tanggalLahir: $('#input-tanggal-lahir').val() || null,
            alamat: $('#input-alamat').val().trim() || null,
            negara: $('#input-negara').val() || null
        };

        // Disable submit buttons to prevent double click
        $('#btn-submit, #btn-cancel').prop('disabled', true);

        // Success callbacks
        const successCb = function (response) {
            const message = currentMode === 'add'
                ? 'Data pribadi berhasil disimpan.'
                : 'Data pribadi berhasil diubah.';
            UIService.showToast(message, 'success');
            UIService.switchView('monitoring');
            loadData();
            $('#btn-submit, #btn-cancel').prop('disabled', false);
        };

        // Error callbacks (validation details display)
        const errorCb = function (xhr) {
            $('#btn-submit, #btn-cancel').prop('disabled', false);
            
            if (xhr.status === 400 && xhr.responseJSON) {
                const errors = xhr.responseJSON;
                let displayGenericError = true;
                
                if (errors.nik) {
                    Validator.markFieldInvalid('#input-nik', '#error-nik', errors.nik);
                    displayGenericError = false;
                }
                if (errors.namaLengkap) {
                    Validator.markFieldInvalid('#input-nama', '#error-nama', errors.namaLengkap);
                    displayGenericError = false;
                }
                
                if (displayGenericError) {
                    UIService.showToast('Gagal menyimpan data. Periksa kembali.', 'danger');
                } else {
                    UIService.showToast('Ada kesalahan isian form. Periksa kembali.', 'danger');
                }
            } else {
                UIService.showToast('Gagal menyimpan data ke server.', 'danger');
            }
        };

        // 3. Delegate request based on mode
        if (currentMode === 'add') {
            ApiService.create(payload, successCb, errorCb);
        } else {
            ApiService.update(selectedNik, payload, successCb, errorCb);
        }
    });
});
