"""
Subject Loader Utility
Loads and manages subject data from the subjects directory
"""

import os
import importlib
from typing import Dict, List, Any

SUBJECTS_DIR = os.path.join(os.path.dirname(os.path.dirname(__file__)), 'subjects')

def get_all_subjects() -> List[str]:
    """Get list of all available subjects"""
    subjects = []
    for filename in os.listdir(SUBJECTS_DIR):
        if filename.endswith('.py') and not filename.startswith('__'):
            subjects.append(filename[:-3])
    return sorted(subjects)

def load_subject(subject_name: str) -> Dict[str, Any]:
    """Load a specific subject module"""
    try:
        module = importlib.import_module(f'subjects.{subject_name}')
        if hasattr(module, 'get_subject_data'):
            return module.get_subject_data()
        return {}
    except ImportError as e:
        print(f"Error loading subject {subject_name}: {e}")
        return {}

def load_all_subjects() -> Dict[str, Dict[str, Any]]:
    """Load all subjects"""
    all_subjects = {}
    for subject in get_all_subjects():
        all_subjects[subject] = load_subject(subject)
    return all_subjects

def get_lesson_count(subject_name: str) -> int:
    """Get number of lessons in a subject"""
    subject_data = load_subject(subject_name)
    return len(subject_data.get('lessons', []))

def validate_subject_structure(subject_name: str) -> bool:
    """Validate that a subject has proper structure"""
    subject_data = load_subject(subject_name)
    required_keys = ['name', 'lessons', 'textbook_reference']
    return all(key in subject_data for key in required_keys)
