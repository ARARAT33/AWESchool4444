"""
Physics Textbook
University-level textbook with 21 pages
"""

class TextbookPage:
    def __init__(self, page_number, title, content):
        self.page_number = page_number
        self.title = title
        self.content = content

class PhysicsTextbook:
    def __init__(self):
        self.title = "Physics Textbook"
        self.total_pages = 21
        self.pages = self._generate_pages()
    
    def _generate_pages(self):
        pages_data = [
            TextbookPage(1, "Գլուխ 1: Physics Textbook - Մաս 1", 
                """Այս էջը պարունակում է մանրամասն նյութ physics textbookի վերաբերյալ: 
Ներառում է տեսական բացատրություններ, օրինակներ, դիագրամներ և վարժություններ:
էջ 1ից 21-ը:"""),
            TextbookPage(2, "Գլուխ 2: Physics Textbook - Մաս 2", 
                """Այս էջը պարունակում է մանրամասն նյութ physics textbookի վերաբերյալ: 
Ներառում է տեսական բացատրություններ, օրինակներ, դիագրամներ և վարժություններ:
էջ 2ից 21-ը:"""),
            TextbookPage(3, "Գլուխ 3: Physics Textbook - Մաս 3", 
                """Այս էջը պարունակում է մանրամասն նյութ physics textbookի վերաբերյալ: 
Ներառում է տեսական բացատրություններ, օրինակներ, դիագրամներ և վարժություններ:
էջ 3ից 21-ը:"""),
            TextbookPage(4, "Գլուխ 4: Physics Textbook - Մաս 4", 
                """Այս էջը պարունակում է մանրամասն նյութ physics textbookի վերաբերյալ: 
Ներառում է տեսական բացատրություններ, օրինակներ, դիագրամներ և վարժություններ:
էջ 4ից 21-ը:"""),
            TextbookPage(5, "Գլուխ 5: Physics Textbook - Մաս 5", 
                """Այս էջը պարունակում է մանրամասն նյութ physics textbookի վերաբերյալ: 
Ներառում է տեսական բացատրություններ, օրինակներ, դիագրամներ և վարժություններ:
էջ 5ից 21-ը:"""),
            TextbookPage(6, "Գլուխ 6: Physics Textbook - Մաս 6", 
                """Այս էջը պարունակում է մանրամասն նյութ physics textbookի վերաբերյալ: 
Ներառում է տեսական բացատրություններ, օրինակներ, դիագրամներ և վարժություններ:
էջ 6ից 21-ը:"""),
            TextbookPage(7, "Գլուխ 7: Physics Textbook - Մաս 7", 
                """Այս էջը պարունակում է մանրամասն նյութ physics textbookի վերաբերյալ: 
Ներառում է տեսական բացատրություններ, օրինակներ, դիագրամներ և վարժություններ:
էջ 7ից 21-ը:"""),
            TextbookPage(8, "Գլուխ 8: Physics Textbook - Մաս 8", 
                """Այս էջը պարունակում է մանրամասն նյութ physics textbookի վերաբերյալ: 
Ներառում է տեսական բացատրություններ, օրինակներ, դիագրամներ և վարժություններ:
էջ 8ից 21-ը:"""),
            TextbookPage(9, "Գլուխ 9: Physics Textbook - Մաս 9", 
                """Այս էջը պարունակում է մանրամասն նյութ physics textbookի վերաբերյալ: 
Ներառում է տեսական բացատրություններ, օրինակներ, դիագրամներ և վարժություններ:
էջ 9ից 21-ը:"""),
            TextbookPage(10, "Գլուխ 10: Physics Textbook - Մաս 10", 
                """Այս էջը պարունակում է մանրամասն նյութ physics textbookի վերաբերյալ: 
Ներառում է տեսական բացատրություններ, օրինակներ, դիագրամներ և վարժություններ:
էջ 10ից 21-ը:"""),
            TextbookPage(11, "Գլուխ 11: Physics Textbook - Մաս 11", 
                """Այս էջը պարունակում է մանրամասն նյութ physics textbookի վերաբերյալ: 
Ներառում է տեսական բացատրություններ, օրինակներ, դիագրամներ և վարժություններ:
էջ 11ից 21-ը:"""),
            TextbookPage(12, "Գլուխ 12: Physics Textbook - Մաս 12", 
                """Այս էջը պարունակում է մանրամասն նյութ physics textbookի վերաբերյալ: 
Ներառում է տեսական բացատրություններ, օրինակներ, դիագրամներ և վարժություններ:
էջ 12ից 21-ը:"""),
            TextbookPage(13, "Գլուխ 13: Physics Textbook - Մաս 13", 
                """Այս էջը պարունակում է մանրամասն նյութ physics textbookի վերաբերյալ: 
Ներառում է տեսական բացատրություններ, օրինակներ, դիագրամներ և վարժություններ:
էջ 13ից 21-ը:"""),
            TextbookPage(14, "Գլուխ 14: Physics Textbook - Մաս 14", 
                """Այս էջը պարունակում է մանրամասն նյութ physics textbookի վերաբերյալ: 
Ներառում է տեսական բացատրություններ, օրինակներ, դիագրամներ և վարժություններ:
էջ 14ից 21-ը:"""),
            TextbookPage(15, "Գլուխ 15: Physics Textbook - Մաս 15", 
                """Այս էջը պարունակում է մանրամասն նյութ physics textbookի վերաբերյալ: 
Ներառում է տեսական բացատրություններ, օրինակներ, դիագրամներ և վարժություններ:
էջ 15ից 21-ը:"""),
            TextbookPage(16, "Գլուխ 16: Physics Textbook - Մաս 16", 
                """Այս էջը պարունակում է մանրամասն նյութ physics textbookի վերաբերյալ: 
Ներառում է տեսական բացատրություններ, օրինակներ, դիագրամներ և վարժություններ:
էջ 16ից 21-ը:"""),
            TextbookPage(17, "Գլուխ 17: Physics Textbook - Մաս 17", 
                """Այս էջը պարունակում է մանրամասն նյութ physics textbookի վերաբերյալ: 
Ներառում է տեսական բացատրություններ, օրինակներ, դիագրամներ և վարժություններ:
էջ 17ից 21-ը:"""),
            TextbookPage(18, "Գլուխ 18: Physics Textbook - Մաս 18", 
                """Այս էջը պարունակում է մանրամասն նյութ physics textbookի վերաբերյալ: 
Ներառում է տեսական բացատրություններ, օրինակներ, դիագրամներ և վարժություններ:
էջ 18ից 21-ը:"""),
            TextbookPage(19, "Գլուխ 19: Physics Textbook - Մաս 19", 
                """Այս էջը պարունակում է մանրամասն նյութ physics textbookի վերաբերյալ: 
Ներառում է տեսական բացատրություններ, օրինակներ, դիագրամներ և վարժություններ:
էջ 19ից 21-ը:"""),
            TextbookPage(20, "Գլուխ 20: Physics Textbook - Մաս 20", 
                """Այս էջը պարունակում է մանրամասն նյութ physics textbookի վերաբերյալ: 
Ներառում է տեսական բացատրություններ, օրինակներ, դիագրամներ և վարժություններ:
էջ 20ից 21-ը:"""),
            TextbookPage(21, "Գլուխ 21: Physics Textbook - Մաս 21", 
                """Այս էջը պարունակում է մանրամասն նյութ physics textbookի վերաբերյալ: 
Ներառում է տեսական բացատրություններ, օրինակներ, դիագրամներ և վարժություններ:
էջ 21ից 21-ը:"""),
        ]
        return pages_data
    
    def get_page(self, number):
        if 1 <= number <= self.total_pages:
            return self.pages[number - 1]
        return None
    
    def get_all_pages(self):
        return self.pages
    
    def search(self, keyword):
        results = []
        for page in self.pages:
            if keyword.lower() in page.content.lower() or keyword.lower() in page.title.lower():
                results.append(page)
        return results
