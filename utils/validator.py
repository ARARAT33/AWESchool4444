"""
Content Validator Utility
Validates subject content for uniqueness and completeness
"""

from typing import Dict, List, Any, Set
from utils.loader import load_all_subjects, load_subject

def check_duplicate_questions(subject_name: str) -> List[str]:
    """Check for duplicate questions within a subject"""
    subject_data = load_subject(subject_name)
    questions = []
    duplicates = []
    
    for lesson in subject_data.get('lessons', []):
        for question in lesson.get('questions', []):
            q_text = question.get('text', '')
            if q_text in questions:
                duplicates.append(q_text)
            else:
                questions.append(q_text)
    
    return duplicates

def validate_lesson_count(subject_name: str, expected: int = 30) -> bool:
    """Validate that a subject has the expected number of lessons"""
    subject_data = load_subject(subject_name)
    actual_count = len(subject_data.get('lessons', []))
    return actual_count == expected

def validate_all_subjects() -> Dict[str, Any]:
    """Validate all subjects and return report"""
    report = {
        'total_subjects': 0,
        'valid_subjects': 0,
        'invalid_subjects': [],
        'duplicate_questions': {},
        'lesson_counts': {}
    }
    
    all_subjects = load_all_subjects()
    report['total_subjects'] = len(all_subjects)
    
    for subject_name, subject_data in all_subjects.items():
        # Check lesson count
        lesson_count = len(subject_data.get('lessons', []))
        report['lesson_counts'][subject_name] = lesson_count
        
        if lesson_count != 30:
            report['invalid_subjects'].append({
                'subject': subject_name,
                'issue': f'Expected 30 lessons, got {lesson_count}'
            })
        
        # Check for duplicates
        duplicates = check_duplicate_questions(subject_name)
        if duplicates:
            report['duplicate_questions'][subject_name] = duplicates
        
        # Check structure
        if all(key in subject_data for key in ['name', 'lessons', 'textbook_reference']):
            report['valid_subjects'] += 1
        else:
            report['invalid_subjects'].append({
                'subject': subject_name,
                'issue': 'Missing required fields'
            })
    
    return report

def check_question_uniqueness_across_subjects() -> Dict[str, List[str]]:
    """Check for duplicate questions across all subjects"""
    all_questions: Dict[str, List[str]] = {}
    
    all_subjects = load_all_subjects()
    
    for subject_name, subject_data in all_subjects.items():
        for lesson in subject_data.get('lessons', []):
            for question in lesson.get('questions', []):
                q_text = question.get('text', '')
                if q_text not in all_questions:
                    all_questions[q_text] = []
                all_questions[q_text].append(subject_name)
    
    # Find duplicates
    duplicates = {
        q: subjects for q, subjects in all_questions.items() 
        if len(subjects) > 1
    }
    
    return duplicates

def generate_validation_report() -> str:
    """Generate a text validation report"""
    report = validate_all_subjects()
    
    output = []
    output.append("=" * 60)
    output.append("SUBJECT VALIDATION REPORT")
    output.append("=" * 60)
    output.append(f"Total Subjects: {report['total_subjects']}")
    output.append(f"Valid Subjects: {report['valid_subjects']}")
    output.append("")
    
    if report['invalid_subjects']:
        output.append("INVALID SUBJECTS:")
        for invalid in report['invalid_subjects']:
            output.append(f"  - {invalid['subject']}: {invalid['issue']}")
        output.append("")
    
    if report['duplicate_questions']:
        output.append("DUPLICATE QUESTIONS FOUND:")
        for subject, dups in report['duplicate_questions'].items():
            output.append(f"  {subject}: {len(dups)} duplicates")
        output.append("")
    
    output.append("LESSON COUNTS:")
    for subject, count in report['lesson_counts'].items():
        status = "✓" if count == 30 else "✗"
        output.append(f"  {status} {subject}: {count} lessons")
    
    output.append("")
    output.append("=" * 60)
    
    return "\n".join(output)
