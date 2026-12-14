package com.poetryisle.service;

import com.poetryisle.common.CurrentUser;
import com.poetryisle.dto.NoteReq;
import com.poetryisle.entity.HandbookNote;
import com.poetryisle.mapper.NoteMapper;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;

@Service
public class NoteService {

    private static final String DEFAULT_COLOR = "rgba(249, 215, 234, 0.6)";

    private final NoteMapper noteMapper;

    public NoteService(NoteMapper noteMapper) {
        this.noteMapper = noteMapper;
    }

    public List<HandbookNote> month(int year, int month) {
        Long uid = CurrentUser.require();
        LocalDate start = LocalDate.of(year, month, 1);
        LocalDate end = start.plusMonths(1);
        return noteMapper.selectByMonth(uid, start, end);
    }

    @Transactional
    public HandbookNote save(LocalDate date, NoteReq req) {
        Long uid = CurrentUser.require();
        String content = req.getContent() == null ? "" : req.getContent().trim();
        if (content.isEmpty()) {
            noteMapper.delete(uid, date);
            return null;
        }
        HandbookNote note = new HandbookNote();
        note.setUserId(uid);
        note.setNoteDate(date);
        note.setContent(content);
        note.setColor(req.getColor() == null || req.getColor().isBlank() ? DEFAULT_COLOR : req.getColor());
        noteMapper.upsert(note);
        return noteMapper.selectByDate(uid, date);
    }
}
