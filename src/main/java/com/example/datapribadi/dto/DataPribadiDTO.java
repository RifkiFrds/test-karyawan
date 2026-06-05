package com.example.datapribadi.dto;

import com.example.datapribadi.model.DataPribadi;
import java.time.LocalDate;
import java.time.Period;

public class DataPribadiDTO {
    private Long nik;
    private String namaLengkap;
    private String jenisKelamin;
    private LocalDate tanggalLahir;
    private String alamat;
    private String negara;
    private Integer umur;

    public DataPribadiDTO() {
    }

    public DataPribadiDTO(DataPribadi entity) {
        this.nik = entity.getNik();
        this.namaLengkap = entity.getNamaLengkap();
        this.jenisKelamin = entity.getJenisKelamin();
        this.tanggalLahir = entity.getTanggalLahir();
        this.alamat = entity.getAlamat();
        this.negara = entity.getNegara();
        
        if (entity.getTanggalLahir() != null) {
            this.umur = Period.between(entity.getTanggalLahir(), LocalDate.now()).getYears();
        } else {
            this.umur = null;
        }
    }

    // Getters and Setters
    public Long getNik() {
        return nik;
    }

    public void setNik(Long nik) {
        this.nik = nik;
    }

    public String getNamaLengkap() {
        return namaLengkap;
    }

    public void setNamaLengkap(String namaLengkap) {
        this.namaLengkap = namaLengkap;
    }

    public String getJenisKelamin() {
        return jenisKelamin;
    }

    public void setJenisKelamin(String jenisKelamin) {
        this.jenisKelamin = jenisKelamin;
    }

    public LocalDate getTanggalLahir() {
        return tanggalLahir;
    }

    public void setTanggalLahir(LocalDate tanggalLahir) {
        this.tanggalLahir = tanggalLahir;
    }

    public String getAlamat() {
        return alamat;
    }

    public void setAlamat(String alamat) {
        this.alamat = alamat;
    }

    public String getNegara() {
        return negara;
    }

    public void setNegara(String negara) {
        this.negara = negara;
    }

    public Integer getUmur() {
        return umur;
    }

    public void setUmur(Integer umur) {
        this.umur = umur;
    }
}
