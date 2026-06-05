/**
 * Manages client-side form validations and feedback states
 */

const Validator = {
    /**
     * Clear invalid border highlights and hide warning text block feeds
     */
    resetValidation(selector = '.input-custom-vertical') {
        $(selector).removeClass('is-invalid-custom');
        $('.invalid-feedback-custom').hide();
    },

    /**
     * Mark a specific input field as invalid and print the warning message
     */
    markFieldInvalid(fieldSelector, errorSelector, errorMessage) {
        $(fieldSelector).addClass('is-invalid-custom');
        $(errorSelector).text(errorMessage).show();
    },

    /**
     * Validate form constraints (Mandatory checks, Numeric NIK checks)
     */
    validateForm() {
        let isValid = true;
        const nikVal = $('#input-nik').val().trim();
        const namaVal = $('#input-nama').val().trim();

        // 1. Validate NIK (Mandatory, Numeric)
        if (!nikVal) {
            this.markFieldInvalid('#input-nik', '#error-nik', 'NIK wajib diisi.');
            isValid = false;
        } else if (!/^\d+$/.test(nikVal)) {
            this.markFieldInvalid('#input-nik', '#error-nik', 'NIK harus berupa angka.');
            isValid = false;
        }

        // 2. Validate Nama Lengkap (Mandatory)
        if (!namaVal) {
            this.markFieldInvalid('#input-nama', '#error-nama', 'Nama Lengkap wajib diisi.');
            isValid = false;
        }

        return isValid;
    }
};
