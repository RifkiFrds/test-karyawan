package com.example.datapribadi.controller;

import com.example.datapribadi.dto.DataPribadiDTO;
import com.example.datapribadi.model.DataPribadi;
import com.example.datapribadi.repository.DataPribadiRepository;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.FieldError;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/data-pribadi")
@CrossOrigin(origins = "*")
public class DataPribadiController {

    private final DataPribadiRepository repository;

    @Autowired
    public DataPribadiController(DataPribadiRepository repository) {
        this.repository = repository;
    }

    // Read list (supports search)
    @GetMapping
    public List<DataPribadiDTO> getAll(
            @RequestParam(value = "nik", required = false) String nik,
            @RequestParam(value = "nama", required = false) String nama) {
        List<DataPribadi> entities;
        String searchNik = (nik != null) ? nik.trim() : "";
        String searchNama = (nama != null) ? nama.trim() : "";

        if (!searchNik.isEmpty() || !searchNama.isEmpty()) {
            entities = repository.search(searchNik, searchNama);
        } else {
            entities = repository.findAll();
        }
        return entities.stream()
                .map(DataPribadiDTO::new)
                .collect(Collectors.toList());
    }

    // Read single
    @GetMapping("/{nik}")
    public ResponseEntity<DataPribadiDTO> getByNik(@PathVariable("nik") Long nik) {
        return repository.findById(nik)
                .map(entity -> ResponseEntity.ok(new DataPribadiDTO(entity)))
                .orElse(ResponseEntity.notFound().build());
    }

    // Create
    @PostMapping
    public ResponseEntity<?> create(@Valid @RequestBody DataPribadi data) {
        if (data.getNik() != null && repository.existsById(data.getNik())) {
            Map<String, String> errors = new HashMap<>();
            errors.put("nik", "NIK sudah terdaftar dalam sistem");
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(errors);
        }
        DataPribadi saved = repository.save(data);
        return ResponseEntity.status(HttpStatus.CREATED).body(new DataPribadiDTO(saved));
    }

    // Update
    @PutMapping("/{nik}")
    public ResponseEntity<?> update(@PathVariable("nik") Long nik, @Valid @RequestBody DataPribadi data) {
        return repository.findById(nik)
                .map(existing -> {
                    existing.setNamaLengkap(data.getNamaLengkap());
                    existing.setJenisKelamin(data.getJenisKelamin());
                    existing.setTanggalLahir(data.getTanggalLahir());
                    existing.setAlamat(data.getAlamat());
                    existing.setNegara(data.getNegara());
                    DataPribadi saved = repository.save(existing);
                    return ResponseEntity.ok(new DataPribadiDTO(saved));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    // Delete
    @DeleteMapping("/{nik}")
    public ResponseEntity<Void> delete(@PathVariable("nik") Long nik) {
        if (!repository.existsById(nik)) {
            return ResponseEntity.notFound().build();
        }
        repository.deleteById(nik);
        return ResponseEntity.noContent().build();
    }

    // Exception Handler for Validation Errors
    @ResponseStatus(HttpStatus.BAD_REQUEST)
    @ExceptionHandler(MethodArgumentNotValidException.class)
    public Map<String, String> handleValidationExceptions(MethodArgumentNotValidException ex) {
        Map<String, String> errors = new HashMap<>();
        ex.getBindingResult().getAllErrors().forEach((error) -> {
            String fieldName = ((FieldError) error).getField();
            String errorMessage = error.getDefaultMessage();
            errors.put(fieldName, errorMessage);
        });
        return errors;
    }
}
