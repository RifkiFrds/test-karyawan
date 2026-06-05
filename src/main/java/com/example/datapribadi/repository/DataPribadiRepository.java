package com.example.datapribadi.repository;

import com.example.datapribadi.model.DataPribadi;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.util.List;

public interface DataPribadiRepository extends JpaRepository<DataPribadi, Long> {

    @Query("SELECT d FROM DataPribadi d WHERE " +
           "(:nik = '' OR CAST(d.nik AS string) LIKE %:nik%) AND " +
           "(:nama = '' OR LOWER(d.namaLengkap) LIKE LOWER(CONCAT('%', :nama, '%')))")
    List<DataPribadi> search(@Param("nik") String nik, @Param("nama") String nama);
}
