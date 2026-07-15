"""
Content Analyzer Utility
Analyzes subject content for statistics and insights
"""

from typing import Dict, List, Any, Set
from collections import Counter
from utils.loader import load_all_subjects, load_subject

def get_question_difficulty_distribution(subject_name: str) -> Dict[str, int]:
    """Get distribution of question difficulties in a subject"""
    subject_data = load_subject(subject_name)
    difficulties = []
    
    for lesson in subject_data.get('lessons', []):
        for question in lesson.get('questions', []):
            difficulties.append(question.get('difficulty', 'medium'))
    
    return dict(Counter(difficulties))

def get_average_questions_per_lesson(subject_name: str) -> float:
    """Calculate average number of questions per lesson"""
    subject_data = load_subject(subject_name)
    lessons = subject_data.get('lessons', [])
    
    if not lessons:
        return 0.0
    
    total_questions = sum(len(l.get('questions', [])) for l in lessons)
    return total_questions / len(lessons)

def analyze_topic_coverage(subject_name: str) -> Dict[str, Any]:
    """Analyze topic coverage in a subject"""
    subject_data = load_subject(subject_name)
    topics = []
    
    for lesson in subject_data.get('lessons', []):
        topic = lesson.get('topic', 'Unknown')
        topics.append(topic)
    
    topic_counts = Counter(topics)
    
    return {
        'total_topics': len(set(topics)),
        'unique_topics': list(set(topics)),
        'topic_frequency': dict(topic_counts),
        'most_common_topics': topic_counts.most_common(5)
    }

def get_subject_statistics(subject_name: str) -> Dict[str, Any]:
    """Get comprehensive statistics for a subject"""
    subject_data = load_subject(subject_name)
    lessons = subject_data.get('lessons', [])
    
    total_questions = sum(len(l.get('questions', [])) for l in lessons)
    difficulty_dist = get_question_difficulty_distribution(subject_name)
    
    return {
        'subject_name': subject_name,
        'total_lessons': len(lessons),
        'total_questions': total_questions,
        'avg_questions_per_lesson': round(get_average_questions_per_lesson(subject_name), 2),
        'difficulty_distribution': difficulty_dist,
        'topic_analysis': analyze_topic_coverage(subject_name)
    }

def compare_subjects(subject_names: List[str]) -> Dict[str, Any]:
    """Compare multiple subjects"""
    comparison = {
        'subjects': {},
        'total_questions_all': 0,
        'total_lessons_all': 0
    }
    
    for subject_name in subject_names:
        stats = get_subject_statistics(subject_name)
        comparison['subjects'][subject_name] = stats
        comparison['total_questions_all'] += stats['total_questions']
        comparison['total_lessons_all'] += stats['total_lessons']
    
    comparison['avg_questions_per_subject'] = round(
        comparison['total_questions_all'] / len(subject_names) if subject_names else 0, 2
    )
    
    return comparison

def find_easiest_and_hardest_lessons(subject_name: str) -> Dict[str, Any]:
    """Find easiest and hardest lessons based on question difficulty"""
    subject_data = load_subject(subject_name)
    lessons = subject_data.get('lessons', [])
    
    lesson_difficulty_scores = []
    
    for lesson in lessons:
        questions = lesson.get('questions', [])
        if not questions:
            continue
        
        # Assign scores: easy=1, medium=2, hard=3
        difficulty_scores = []
        for q in questions:
            diff = q.get('difficulty', 'medium')
            if diff == 'easy':
                difficulty_scores.append(1)
            elif diff == 'hard':
                difficulty_scores.append(3)
            else:
                difficulty_scores.append(2)
        
        avg_score = sum(difficulty_scores) / len(difficulty_scores)
        lesson_difficulty_scores.append({
            'lesson': lesson.get('number', 0),
            'title': lesson.get('title', ''),
            'avg_difficulty': avg_score
        })
    
    if not lesson_difficulty_scores:
        return {'easiest': None, 'hardest': None}
    
    easiest = min(lesson_difficulty_scores, key=lambda x: x['avg_difficulty'])
    hardest = max(lesson_difficulty_scores, key=lambda x: x['avg_difficulty'])
    
    return {
        'easiest': easiest,
        'hardest': hardest
    }

def generate_analytics_report() -> str:
    """Generate comprehensive analytics report for all subjects"""
    all_subjects = load_all_subjects()
    
    output = []
    output.append("=" * 70)
    output.append("COMPREHENSIVE ANALYTICS REPORT")
    output.append("=" * 70)
    output.append("")
    
    total_questions = 0
    total_lessons = 0
    
    for subject_name in sorted(all_subjects.keys()):
        stats = get_subject_statistics(subject_name)
        total_questions += stats['total_questions']
        total_lessons += stats['total_lessons']
        
        output.append(f"SUBJECT: {subject_name.upper()}")
        output.append("-" * 50)
        output.append(f"  Total Lessons: {stats['total_lessons']}")
        output.append(f"  Total Questions: {stats['total_questions']}")
        output.append(f"  Avg Questions/Lesson: {stats['avg_questions_per_lesson']}")
        output.append(f"  Difficulty Distribution: {stats['difficulty_distribution']}")
        
        easiest_hardest = find_easiest_and_hardest_lessons(subject_name)
        if easiest_hardest['easiest']:
            output.append(f"  Easiest Lesson: {easiest_hardest['easiest']['title']} (Lesson {easiest_hardest['easiest']['lesson']})")
        if easiest_hardest['hardest']:
            output.append(f"  Hardest Lesson: {easiest_hardest['hardest']['title']} (Lesson {easiest_hardest['hardest']['lesson']})")
        
        output.append("")
    
    output.append("=" * 70)
    output.append("OVERALL STATISTICS")
    output.append("=" * 70)
    output.append(f"Total Subjects: {len(all_subjects)}")
    output.append(f"Total Lessons: {total_lessons}")
    output.append(f"Total Questions: {total_questions}")
    output.append(f"Average Questions per Subject: {round(total_questions / len(all_subjects) if all_subjects else 0, 2)}")
    output.append("=" * 70)
    
    return "\n".join(output)
