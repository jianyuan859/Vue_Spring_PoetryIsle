package com.poetryisle.controller;

import com.poetryisle.common.Result;
import com.poetryisle.dto.NoteReq;
import com.poetryisle.entity.HandbookNote;
import com.poetryisle.service.NoteService;
import jakarta.validation.Valid;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/notes")
public class NoteController {

    private final NoteService noteService;

    public NoteController(NoteService noteService) {
        this.noteService = noteService;
    }

    @GetMapping
    public Result<List<HandbookNote>> month(@RequestParam int year, @RequestParam int month) {
        return Result.ok(noteService.month(year, month));
    }

    @PutMapping("/{date}")
    public Result<HandbookNote> save(@PathVariable @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date,
                                     @Valid @RequestBody NoteReq req) {
        return Result.ok(noteService.save(date, req));
    }
}
