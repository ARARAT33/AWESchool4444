"""
Data Exporter Utility
Exports subject data to various formats (JSON, CSV, XML)
"""

import json
import csv
import os
from typing import Dict, List, Any
from utils.loader import load_all_subjects, load_subject

EXPORT_DIR = os.path.join(os.path.dirname(os.path.dirname(__file__)), 'exports')

def ensure_export_dir():
    """Create export directory if it doesn't exist"""
    if not os.path.exists(EXPORT_DIR):
        os.makedirs(EXPORT_DIR)

def export_to_json(subject_name: str = None, pretty: bool = True) -> str:
    """Export subject data to JSON format"""
    ensure_export_dir()
    
    if subject_name:
        data = load_subject(subject_name)
        filename = f"{subject_name}.json"
    else:
        data = load_all_subjects()
        filename = "all_subjects.json"
    
    filepath = os.path.join(EXPORT_DIR, filename)
    
    with open(filepath, 'w', encoding='utf-8') as f:
        json.dump(data, f, ensure_ascii=False, indent=2 if pretty else None)
    
    return filepath

def export_all_to_json() -> List[str]:
    """Export each subject to individual JSON files"""
    ensure_export_dir()
    all_subjects = load_all_subjects()
    filepaths = []
    
    for subject_name, subject_data in all_subjects.items():
        filepath = os.path.join(EXPORT_DIR, f"{subject_name}.json")
        with open(filepath, 'w', encoding='utf-8') as f:
            json.dump(subject_data, f, ensure_ascii=False, indent=2)
        filepaths.append(filepath)
    
    return filepaths

def export_lessons_to_csv(subject_name: str) -> str:
    """Export lessons from a subject to CSV format"""
    ensure_export_dir()
    subject_data = load_subject(subject_name)
    
    filepath = os.path.join(EXPORT_DIR, f"{subject_name}_lessons.csv")
    
    with open(filepath, 'w', newline='', encoding='utf-8') as f:
        writer = csv.writer(f)
        writer.writerow(['Lesson Number', 'Title', 'Topic', 'Question Count'])
        
        for lesson in subject_data.get('lessons', []):
            writer.writerow([
                lesson.get('number', ''),
                lesson.get('title', ''),
                lesson.get('topic', ''),
                len(lesson.get('questions', []))
            ])
    
    return filepath

def export_questions_to_csv(subject_name: str) -> str:
    """Export all questions from a subject to CSV format"""
    ensure_export_dir()
    subject_data = load_subject(subject_name)
    
    filepath = os.path.join(EXPORT_DIR, f"{subject_name}_questions.csv")
    
    with open(filepath, 'w', newline='', encoding='utf-8') as f:
        writer = csv.writer(f)
        writer.writerow(['Lesson', 'Question Text', 'Answer', 'Difficulty'])
        
        for lesson in subject_data.get('lessons', []):
            lesson_num = lesson.get('number', '')
            for question in lesson.get('questions', []):
                writer.writerow([
                    lesson_num,
                    question.get('text', ''),
                    question.get('answer', ''),
                    question.get('difficulty', '')
                ])
    
    return filepath

def export_summary_report() -> str:
    """Export a summary report of all subjects"""
    ensure_export_dir()
    all_subjects = load_all_subjects()
    
    filepath = os.path.join(EXPORT_DIR, "summary_report.txt")
    
    with open(filepath, 'w', encoding='utf-8') as f:
        f.write("SUBJECTS SUMMARY REPORT\n")
        f.write("=" * 60 + "\n\n")
        f.write(f"Total Subjects: {len(all_subjects)}\n\n")
        
        total_lessons = 0
        total_questions = 0
        
        for subject_name, subject_data in all_subjects.items():
            lessons = subject_data.get('lessons', [])
            num_lessons = len(lessons)
            num_questions = sum(len(l.get('questions', [])) for l in lessons)
            
            total_lessons += num_lessons
            total_questions += num_questions
            
            f.write(f"Subject: {subject_name}\n")
            f.write(f"  Lessons: {num_lessons}\n")
            f.write(f"  Questions: {num_questions}\n")
            f.write(f"  Textbook: {subject_data.get('textbook_reference', 'N/A')}\n")
            f.write("\n")
        
        f.write("=" * 60 + "\n")
        f.write(f"TOTAL LESSONS: {total_lessons}\n")
        f.write(f"TOTAL QUESTIONS: {total_questions}\n")
    
    return filepath

def export_complete_package() -> Dict[str, Any]:
    """Export all data in all formats"""
    results = {
        'json_files': [],
        'csv_files': [],
        'reports': []
    }
    
    # Export all JSON
    results['json_files'] = export_all_to_json()
    
    # Export combined JSON
    results['json_files'].append(export_to_json(pretty=True))
    
    # Export CSVs for each subject
    all_subjects = load_all_subjects()
    for subject_name in all_subjects.keys():
        results['csv_files'].append(export_lessons_to_csv(subject_name))
        results['csv_files'].append(export_questions_to_csv(subject_name))
    
    # Export summary report
    results['reports'].append(export_summary_report())
    
    return results
