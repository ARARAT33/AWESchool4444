"""
Text Formatter Utility
Formats and displays subject content in various ways
"""

from typing import Dict, List, Any
from utils.loader import load_all_subjects, load_subject

def format_lesson(lesson: Dict[str, Any], show_answers: bool = False) -> str:
    """Format a single lesson for display"""
    output = []
    
    output.append(f"Lesson {lesson.get('number', '?')}: {lesson.get('title', 'Untitled')}")
    output.append(f"Topic: {lesson.get('topic', 'Unknown')}")
    output.append("-" * 50)
    
    questions = lesson.get('questions', [])
    for i, question in enumerate(questions, 1):
        output.append(f"\nQ{i}. {question.get('text', '')}")
        if show_answers:
            output.append(f"   Answer: {question.get('answer', 'N/A')}")
            output.append(f"   Difficulty: {question.get('difficulty', 'medium')}")
    
    return "\n".join(output)

def format_subject(subject_name: str, show_answers: bool = False) -> str:
    """Format an entire subject for display"""
    subject_data = load_subject(subject_name)
    
    output = []
    output.append("=" * 60)
    output.append(f"SUBJECT: {subject_data.get('name', subject_name).upper()}")
    output.append("=" * 60)
    output.append(f"Textbook Reference: {subject_data.get('textbook_reference', 'N/A')}")
    output.append("")
    
    for lesson in subject_data.get('lessons', []):
        output.append(format_lesson(lesson, show_answers))
        output.append("")
    
    return "\n".join(output)

def format_question_card(question: Dict[str, Any]) -> str:
    """Format a question as a study card"""
    output = []
    output.append("┌" + "─" * 58 + "┐")
    output.append("│" + " QUESTION".ljust(58) + "│")
    output.append("├" + "─" * 58 + "┤")
    
    q_text = question.get('text', '')
    # Wrap text to fit in card
    words = q_text.split()
    lines = []
    current_line = ""
    
    for word in words:
        if len(current_line) + len(word) + 1 <= 56:
            current_line += (" " if current_line else "") + word
        else:
            if current_line:
                lines.append(current_line)
            current_line = word
    
    if current_line:
        lines.append(current_line)
    
    for line in lines:
        output.append("│ " + line.ljust(56) + " │")
    
    output.append("└" + "─" * 58 + "┘")
    
    return "\n".join(output)

def create_study_guide(subject_name: str) -> str:
    """Create a formatted study guide for a subject"""
    subject_data = load_subject(subject_name)
    
    output = []
    output.append("╔" + "═" * 58 + "╗")
    title = f" STUDY GUIDE: {subject_data.get('name', subject_name).upper()} "
    output.append("║" + title.center(58) + "║")
    output.append("╚" + "═" * 58 + "╝")
    output.append("")
    
    # Group lessons by topic
    topics = {}
    for lesson in subject_data.get('lessons', []):
        topic = lesson.get('topic', 'General')
        if topic not in topics:
            topics[topic] = []
        topics[topic].append(lesson)
    
    for topic, lessons in sorted(topics.items()):
        output.append(f"\n📚 TOPIC: {topic}")
        output.append("─" * 58)
        
        for lesson in lessons:
            output.append(f"  • Lesson {lesson.get('number', '?')}: {lesson.get('title', '')}")
            num_questions = len(lesson.get('questions', []))
            output.append(f"    ({num_questions} practice questions)")
    
    output.append("\n" + "=" * 60)
    output.append(f"Total Lessons: {len(subject_data.get('lessons', []))}")
    total_q = sum(len(l.get('questions', [])) for l in subject_data.get('lessons', []))
    output.append(f"Total Questions: {total_q}")
    output.append("=" * 60)
    
    return "\n".join(output)

def create_quick_reference(subject_name: str) -> str:
    """Create a quick reference sheet for a subject"""
    subject_data = load_subject(subject_name)
    
    output = []
    output.append("QUICK REFERENCE: " + subject_data.get('name', subject_name).upper())
    output.append("=" * 60)
    output.append("")
    
    # List all lesson titles with numbers
    for lesson in subject_data.get('lessons', []):
        output.append(f"{lesson.get('number', '?'):2d}. {lesson.get('title', 'Untitled')}")
    
    output.append("")
    output.append("=" * 60)
    
    return "\n".join(output)

def format_for_print(subject_name: str) -> str:
    """Format subject content optimized for printing"""
    subject_data = load_subject(subject_name)
    
    output = []
    output.append(f"Subject: {subject_data.get('name', subject_name)}")
    output.append(f"Generated: Study Materials")
    output.append("=" * 70)
    output.append("")
    
    page_num = 1
    lessons_per_page = 5
    
    for i, lesson in enumerate(subject_data.get('lessons', []), 1):
        if (i - 1) % lessons_per_page == 0 and i > 1:
            output.append(f"\n--- Page {page_num} ---\n")
            page_num += 1
        
        output.append(f"LESSON {lesson.get('number', '?')}: {lesson.get('title', '')}")
        output.append(f"Topic: {lesson.get('topic', 'Unknown')}")
        output.append("")
        
        for j, question in enumerate(lesson.get('questions', []), 1):
            output.append(f"  {j}. {question.get('text', '')}")
            output.append(f"     Answer: {question.get('answer', 'N/A')}")
            output.append(f"     Level: {question.get('difficulty', 'medium')}")
            output.append("")
        
        output.append("-" * 70)
        output.append("")
    
    return "\n".join(output)

def generate_all_formatted_outputs() -> Dict[str, str]:
    """Generate all formatted outputs for all subjects"""
    all_subjects = load_all_subjects()
    results = {}
    
    for subject_name in all_subjects.keys():
        results[f"{subject_name}_full"] = format_subject(subject_name, show_answers=True)
        results[f"{subject_name}_study_guide"] = create_study_guide(subject_name)
        results[f"{subject_name}_quick_ref"] = create_quick_reference(subject_name)
        results[f"{subject_name}_print"] = format_for_print(subject_name)
    
    return results
