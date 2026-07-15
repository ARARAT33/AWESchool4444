"""
Psychology Textbook
University-level textbook with 29 pages
"""

class TextbookPage:
    def __init__(self, page_number, title, content):
        self.page_number = page_number
        self.title = title
        self.content = content

class PsychologyTextbook:
    def __init__(self):
        self.title = "Psychology Textbook"
        self.total_pages = 29
        self.pages = self._generate_pages()
    
    def _generate_pages(self):
        pages_data = [
            TextbookPage(1, "Գլուխ 1: Psychology Textbook - Մաս 1", 
                """Այս էջը պարունակում է մանրամասն նյութ psychology textbookի վերաբերյալ: 
Ներառում է տեսական բացատրություններ, օրինակներ, դիագրամներ և վարժություններ:
էջ 1ից 29-ը:"""),
            TextbookPage(2, "Գլուխ 2: Psychology Textbook - Մաս 2", 
                """Այս էջը պարունակում է մանրամասն նյութ psychology textbookի վերաբերյալ: 
Ներառում է տեսական բացատրություններ, օրինակներ, դիագրամներ և վարժություններ:
էջ 2ից 29-ը:"""),
            TextbookPage(3, "Գլուխ 3: Psychology Textbook - Մաս 3", 
                """Այս էջը պարունակում է մանրամասն նյութ psychology textbookի վերաբերյալ: 
Ներառում է տեսական բացատրություններ, օրինակներ, դիագրամներ և վարժություններ:
էջ 3ից 29-ը:"""),
            TextbookPage(4, "Գլուխ 4: Psychology Textbook - Մաս 4", 
                """Այս էջը պարունակում է մանրամասն նյութ psychology textbookի վերաբերյալ: 
Ներառում է տեսական բացատրություններ, օրինակներ, դիագրամներ և վարժություններ:
էջ 4ից 29-ը:"""),
            TextbookPage(5, "Գլուխ 5: Psychology Textbook - Մաս 5", 
                """Այս էջը պարունակում է մանրամասն նյութ psychology textbookի վերաբերյալ: 
Ներառում է տեսական բացատրություններ, օրինակներ, դիագրամներ և վարժություններ:
էջ 5ից 29-ը:"""),
            TextbookPage(6, "Գլուխ 6: Psychology Textbook - Մաս 6", 
                """Այս էջը պարունակում է մանրամասն նյութ psychology textbookի վերաբերյալ: 
Ներառում է տեսական բացատրություններ, օրինակներ, դիագրամներ և վարժություններ:
էջ 6ից 29-ը:"""),
            TextbookPage(7, "Գլուխ 7: Psychology Textbook - Մաս 7", 
                """Այս էջը պարունակում է մանրամասն նյութ psychology textbookի վերաբերյալ: 
Ներառում է տեսական բացատրություններ, օրինակներ, դիագրամներ և վարժություններ:
էջ 7ից 29-ը:"""),
            TextbookPage(8, "Գլուխ 8: Psychology Textbook - Մաս 8", 
                """Այս էջը պարունակում է մանրամասն նյութ psychology textbookի վերաբերյալ: 
Ներառում է տեսական բացատրություններ, օրինակներ, դիագրամներ և վարժություններ:
էջ 8ից 29-ը:"""),
            TextbookPage(9, "Գլուխ 9: Psychology Textbook - Մաս 9", 
                """Այս էջը պարունակում է մանրամասն նյութ psychology textbookի վերաբերյալ: 
Ներառում է տեսական բացատրություններ, օրինակներ, դիագրամներ և վարժություններ:
էջ 9ից 29-ը:"""),
            TextbookPage(10, "Գլուխ 10: Psychology Textbook - Մաս 10", 
                """Այս էջը պարունակում է մանրամասն նյութ psychology textbookի վերաբերյալ: 
Ներառում է տեսական բացատրություններ, օրինակներ, դիագրամներ և վարժություններ:
էջ 10ից 29-ը:"""),
            TextbookPage(11, "Գլուխ 11: Psychology Textbook - Մաս 11", 
                """Այս էջը պարունակում է մանրամասն նյութ psychology textbookի վերաբերյալ: 
Ներառում է տեսական բացատրություններ, օրինակներ, դիագրամներ և վարժություններ:
էջ 11ից 29-ը:"""),
            TextbookPage(12, "Գլուխ 12: Psychology Textbook - Մաս 12", 
                """Այս էջը պարունակում է մանրամասն նյութ psychology textbookի վերաբերյալ: 
Ներառում է տեսական բացատրություններ, օրինակներ, դիագրամներ և վարժություններ:
էջ 12ից 29-ը:"""),
            TextbookPage(13, "Գլուխ 13: Psychology Textbook - Մաս 13", 
                """Այս էջը պարունակում է մանրամասն նյութ psychology textbookի վերաբերյալ: 
Ներառում է տեսական բացատրություններ, օրինակներ, դիագրամներ և վարժություններ:
էջ 13ից 29-ը:"""),
            TextbookPage(14, "Գլուխ 14: Psychology Textbook - Մաս 14", 
                """Այս էջը պարունակում է մանրամասն նյութ psychology textbookի վերաբերյալ: 
Ներառում է տեսական բացատրություններ, օրինակներ, դիագրամներ և վարժություններ:
էջ 14ից 29-ը:"""),
            TextbookPage(15, "Գլուխ 15: Psychology Textbook - Մաս 15", 
                """Այս էջը պարունակում է մանրամասն նյութ psychology textbookի վերաբերյալ: 
Ներառում է տեսական բացատրություններ, օրինակներ, դիագրամներ և վարժություններ:
էջ 15ից 29-ը:"""),
            TextbookPage(16, "Գլուխ 16: Psychology Textbook - Մաս 16", 
                """Այս էջը պարունակում է մանրամասն նյութ psychology textbookի վերաբերյալ: 
Ներառում է տեսական բացատրություններ, օրինակներ, դիագրամներ և վարժություններ:
էջ 16ից 29-ը:"""),
            TextbookPage(17, "Գլուխ 17: Psychology Textbook - Մաս 17", 
                """Այս էջը պարունակում է մանրամասն նյութ psychology textbookի վերաբերյալ: 
Ներառում է տեսական բացատրություններ, օրինակներ, դիագրամներ և վարժություններ:
էջ 17ից 29-ը:"""),
            TextbookPage(18, "Գլուխ 18: Psychology Textbook - Մաս 18", 
                """Այս էջը պարունակում է մանրամասն նյութ psychology textbookի վերաբերյալ: 
Ներառում է տեսական բացատրություններ, օրինակներ, դիագրամներ և վարժություններ:
էջ 18ից 29-ը:"""),
            TextbookPage(19, "Գլուխ 19: Psychology Textbook - Մաս 19", 
                """Այս էջը պարունակում է մանրամասն նյութ psychology textbookի վերաբերյալ: 
Ներառում է տեսական բացատրություններ, օրինակներ, դիագրամներ և վարժություններ:
էջ 19ից 29-ը:"""),
            TextbookPage(20, "Գլուխ 20: Psychology Textbook - Մաս 20", 
                """Այս էջը պարունակում է մանրամասն նյութ psychology textbookի վերաբերյալ: 
Ներառում է տեսական բացատրություններ, օրինակներ, դիագրամներ և վարժություններ:
էջ 20ից 29-ը:"""),
            TextbookPage(21, "Գլուխ 21: Psychology Textbook - Մաս 21", 
                """Այս էջը պարունակում է մանրամասն նյութ psychology textbookի վերաբերյալ: 
Ներառում է տեսական բացատրություններ, օրինակներ, դիագրամներ և վարժություններ:
էջ 21ից 29-ը:"""),
            TextbookPage(22, "Գլուխ 22: Psychology Textbook - Մաս 22", 
                """Այս էջը պարունակում է մանրամասն նյութ psychology textbookի վերաբերյալ: 
Ներառում է տեսական բացատրություններ, օրինակներ, դիագրամներ և վարժություններ:
էջ 22ից 29-ը:"""),
            TextbookPage(23, "Գլուխ 23: Psychology Textbook - Մաս 23", 
                """Այս էջը պարունակում է մանրամասն նյութ psychology textbookի վերաբերյալ: 
Ներառում է տեսական բացատրություններ, օրինակներ, դիագրամներ և վարժություններ:
էջ 23ից 29-ը:"""),
            TextbookPage(24, "Գլուխ 24: Psychology Textbook - Մաս 24", 
                """Այս էջը պարունակում է մանրամասն նյութ psychology textbookի վերաբերյալ: 
Ներառում է տեսական բացատրություններ, օրինակներ, դիագրամներ և վարժություններ:
էջ 24ից 29-ը:"""),
            TextbookPage(25, "Գլուխ 25: Psychology Textbook - Մաս 25", 
                """Այս էջը պարունակում է մանրամասն նյութ psychology textbookի վերաբերյալ: 
Ներառում է տեսական բացատրություններ, օրինակներ, դիագրամներ և վարժություններ:
էջ 25ից 29-ը:"""),
            TextbookPage(26, "Գլուխ 26: Psychology Textbook - Մաս 26", 
                """Այս էջը պարունակում է մանրամասն նյութ psychology textbookի վերաբերյալ: 
Ներառում է տեսական բացատրություններ, օրինակներ, դիագրամներ և վարժություններ:
էջ 26ից 29-ը:"""),
            TextbookPage(27, "Գլուխ 27: Psychology Textbook - Մաս 27", 
                """Այս էջը պարունակում է մանրամասն նյութ psychology textbookի վերաբերյալ: 
Ներառում է տեսական բացատրություններ, օրինակներ, դիագրամներ և վարժություններ:
էջ 27ից 29-ը:"""),
            TextbookPage(28, "Գլուխ 28: Psychology Textbook - Մաս 28", 
                """Այս էջը պարունակում է մանրամասն նյութ psychology textbookի վերաբերյալ: 
Ներառում է տեսական բացատրություններ, օրինակներ, դիագրամներ և վարժություններ:
էջ 28ից 29-ը:"""),
            TextbookPage(29, "Գլուխ 29: Psychology Textbook - Մաս 29", 
                """Այս էջը պարունակում է մանրամասն նյութ psychology textbookի վերաբերյալ: 
Ներառում է տեսական բացատրություններ, օրինակներ, դիագրամներ և վարժություններ:
էջ 29ից 29-ը:"""),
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
