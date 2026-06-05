/**
 * Handles view rendering, switches, table generation, formatting, and modals
 */

const UIService = {
    deleteModal: null,
    bsToast: null,

    /**
     * Bootstrap toasts and modals initialization
     */
    init() {
        this.deleteModal = new bootstrap.Modal(document.getElementById('delete-modal'));
        this.bsToast = new bootstrap.Toast(document.getElementById('app-toast'), { delay: 4000 });
    },

    /**
     * Swap visible view panel inside SPA structure with smooth transitions
     */
    switchView(viewName) {
        if (viewName === 'monitoring') {
            $('#form-view').removeClass('active-view');
            setTimeout(() => {
                $('#form-view').addClass('d-none');
                $('#monitoring-view').removeClass('d-none');
                setTimeout(() => $('#monitoring-view').addClass('active-view'), 50);
            }, 250);
        } else if (viewName === 'form') {
            Validator.resetValidation();
            $('#monitoring-view').removeClass('active-view');
            setTimeout(() => {
                $('#monitoring-view').addClass('d-none');
                $('#form-view').removeClass('d-none');
                setTimeout(() => $('#form-view').addClass('active-view'), 50);
            }, 250);
        }
    },

    /**
     * Display a Bootstrap Toast Alert
     */
    showToast(message, type = 'success') {
        const toastEl = $('#app-toast');
        $('#toast-body-text').text(message);
        
        // Remove existing theme classes
        toastEl.removeClass('toast-success toast-danger');
        
        if (type === 'success') {
            toastEl.addClass('toast-success');
        } else {
            toastEl.addClass('toast-danger');
        }

        this.bsToast.show();
    },

    /**
     * Inject loading spinner into table grid body
     */
    showLoader() {
        $('#data-table-body').html(`
            <tr>
                <td colspan="9" class="text-center py-4">
                    <div class="spinner-border text-primary" role="status">
                        <span class="visually-hidden">Loading...</span>
                    </div>
                    <p class="mt-2 text-muted small mb-0">Memuat data pribadi...</p>
                </td>
            </tr>
        `);
    },

    /**
     * Inject server connection failure warning into table body
     */
    showErrorState() {
        $('#data-table-body').html(`
            <tr>
                <td colspan="9" class="text-center py-4 text-danger">
                    <i class="fa-solid fa-circle-exclamation fs-4 mb-2 d-block"></i>
                    Koneksi server gagal. Silakan coba beberapa saat lagi.
                </td>
            </tr>
        `);
        $('#data-count-summary').text('Menampilkan 0 data');
    },

    /**
     * Render the fetched data items into table rows
     */
    renderTable(items) {
        const tableBody = $('#data-table-body');
        tableBody.empty();

        if (items.length === 0) {
            tableBody.html(`
                <tr>
                    <td colspan="9" class="text-center py-4">
                        <p class="text-muted mb-0">Tidak ada data ditemukan</p>
                    </td>
                </tr>
            `);
            $('#data-count-summary').text('Menampilkan 0 data');
            return;
        }

        items.forEach((item, index) => {
            const no = index + 1;
            const umurFormatted = item.umur !== null ? item.umur : '-';
            const tglLahirFormatted = item.tanggalLahir ? this.formatDate(item.tanggalLahir) : '-';
            const alamatFormatted = item.alamat ? this.escapeHtml(item.alamat) : '-';
            const negaraFormatted = item.negara ? this.escapeHtml(item.negara) : '-';
            const genderFormatted = this.escapeHtml(item.jenisKelamin || '-');

            const row = `
                <tr>
                    <td class="text-center">${no}</td>
                    <td>${item.nik}</td>
                    <td>${this.escapeHtml(item.namaLengkap)}</td>
                    <td class="text-center">${umurFormatted}</td>
                    <td>${tglLahirFormatted}</td>
                    <td>${genderFormatted}</td>
                    <td>${alamatFormatted}</td>
                    <td>${negaraFormatted}</td>
                    <td class="text-center">
                        <a href="javascript:void(0)" class="action-link action-link-detail btn-detail me-2" data-nik="${item.nik}">Detail</a>
                        <a href="javascript:void(0)" class="action-link action-link-edit btn-edit me-2" data-nik="${item.nik}">Edit</a>
                        <a href="javascript:void(0)" class="action-link action-link-delete btn-delete" data-nik="${item.nik}" data-nama="${this.escapeHtml(item.namaLengkap)}">Delete</a>
                    </td>
                </tr>
            `;
            tableBody.append(row);
        });

        $('#data-count-summary').text(`Menampilkan ${items.length} data`);
    },

    /**
     * Configure form inputs based on the mode (add, edit, detail)
     */
    configureForm(mode, data = null) {
        const form = $('#data-form');
        
        // Reset form inputs first
        form[0].reset();
        
        // Enabled state resets
        form.find('input, select, textarea').prop('disabled', false).prop('readonly', false);
        $('#btn-submit').show();

        if (mode === 'add') {
            $('#form-title').text('Tambah Data Baru');
            $('#input-nik').prop('readonly', false);
            $('#btn-submit').text('Simpan').show();
        } 
        else if (mode === 'edit') {
            $('#form-title').text('Edit Data Pribadi');
            
            $('#input-nik').val(data.nik).prop('readonly', true);
            $('#input-nama').val(data.namaLengkap);
            
            if (data.jenisKelamin === 'Perempuan') {
                $('#gender-female').prop('checked', true);
            } else {
                $('#gender-male').prop('checked', true);
            }
            
            $('#input-tanggal-lahir').val(data.tanggalLahir || '');
            $('#input-alamat').val(data.alamat || '');
            $('#input-negara').val(data.negara || '');
            
            $('#btn-submit').text('Ubah').show();
        } 
        else if (mode === 'detail') {
            $('#form-title').text('Detail Data Pribadi');
            
            $('#input-nik').val(data.nik);
            $('#input-nama').val(data.namaLengkap);
            
            if (data.jenisKelamin === 'Perempuan') {
                $('#gender-female').prop('checked', true);
            } else {
                $('#gender-male').prop('checked', true);
            }
            
            $('#input-tanggal-lahir').val(data.tanggalLahir || '');
            $('#input-alamat').val(data.alamat || '');
            $('#input-negara').val(data.negara || '');
            
            // Disable all fields for read-only view
            form.find('input, select, textarea').prop('disabled', true);
            $('#btn-submit').hide();
        }
    },

    /**
     * Format LocalDate string (YYYY-MM-DD) into custom mockup format (DD-MMM-YY)
     * e.g. "1987-06-24" -> "24-Jun-87"
     */
    formatDate(dateStr) {
        if (!dateStr) return '';
        const parts = dateStr.split('-');
        if (parts.length !== 3) return dateStr;
        
        const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        const year = parts[0].substring(2); // Last 2 digits
        const monthIdx = parseInt(parts[1], 10) - 1;
        const month = months[monthIdx] || parts[1];
        const day = parts[2];
        return `${day}-${month}-${year}`;
    },

    /**
     * Escape HTML symbols to avoid XSS issues
     */
    escapeHtml(text) {
        if (!text) return '';
        return text
            .toString()
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#039;");
    }
};
