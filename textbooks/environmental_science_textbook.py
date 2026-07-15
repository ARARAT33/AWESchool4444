"""
Environmental Science Textbook
University-level textbook with 22 pages
"""

class TextbookPage:
    def __init__(self, page_number, title, content):
        self.page_number = page_number
        self.title = title
        self.content = content

class EnvironmentalScienceTextbook:
    def __init__(self):
        self.title = "Environmental Science Textbook"
        self.total_pages = 22
        self.pages = self._generate_pages()
    
    def _generate_pages(self):
        pages_data = [
            TextbookPage(1, "Գլուխ 1: Environmental Science Textbook - Մաս 1", 
                """Այս էջը պարունակում է մանրամասն նյութ environmental science textbookի վերաբերյալ: 
Ներառում է տեսական բացատրություններ, օրինակներ, դիագրամներ և վարժություններ:
էջ 1ից 22-ը:"""),
            TextbookPage(2, "Գլուխ 2: Environmental Science Textbook - Մաս 2", 
                """Այս էջը պարունակում է մանրամասն նյութ environmental science textbookի վերաբերյալ: 
Ներառում է տեսական բացատրություններ, օրինակներ, դիագրամներ և վարժություններ:
էջ 2ից 22-ը:"""),
            TextbookPage(3, "Գլուխ 3: Environmental Science Textbook - Մաս 3", 
                """Այս էջը պարունակում է մանրամասն նյութ environmental science textbookի վերաբերյալ: 
Ներառում է տեսական բացատրություններ, օրինակներ, դիագրամներ և վարժություններ:
էջ 3ից 22-ը:"""),
            TextbookPage(4, "Գլուխ 4: Environmental Science Textbook - Մաս 4", 
                """Այս էջը պարունակում է մանրամասն նյութ environmental science textbookի վերաբերյալ: 
Ներառում է տեսական բացատրություններ, օրինակներ, դիագրամներ և վարժություններ:
էջ 4ից 22-ը:"""),
            TextbookPage(5, "Գլուխ 5: Environmental Science Textbook - Մաս 5", 
                """Այս էջը պարունակում է մանրամասն նյութ environmental science textbookի վերաբերյալ: 
Ներառում է տեսական բացատրություններ, օրինակներ, դիագրամներ և վարժություններ:
էջ 5ից 22-ը:"""),
            TextbookPage(6, "Գլուխ 6: Environmental Science Textbook - Մաս 6", 
                """Այս էջը պարունակում է մանրամասն նյութ environmental science textbookի վերաբերյալ: 
Ներառում է տեսական բացատրություններ, օրինակներ, դիագրամներ և վարժություններ:
էջ 6ից 22-ը:"""),
            TextbookPage(7, "Գլուխ 7: Environmental Science Textbook - Մաս 7", 
                """Այս էջը պարունակում է մանրամասն նյութ environmental science textbookի վերաբերյալ: 
Ներառում է տեսական բացատրություններ, օրինակներ, դիագրամներ և վարժություններ:
էջ 7ից 22-ը:"""),
            TextbookPage(8, "Գլուխ 8: Environmental Science Textbook - Մաս 8", 
                """Այս էջը պարունակում է մանրամասն նյութ environmental science textbookի վերաբերյալ: 
Ներառում է տեսական բացատրություններ, օրինակներ, դիագրամներ և վարժություններ:
էջ 8ից 22-ը:"""),
            TextbookPage(9, "Գլուխ 9: Environmental Science Textbook - Մաս 9", 
                """Այս էջը պարունակում է մանրամասն նյութ environmental science textbookի վերաբերյալ: 
Ներառում է տեսական բացատրություններ, օրինակներ, դիագրամներ և վարժություններ:
էջ 9ից 22-ը:"""),
            TextbookPage(10, "Գլուխ 10: Environmental Science Textbook - Մաս 10", 
                """Այս էջը պարունակում է մանրամասն նյութ environmental science textbookի վերաբերյալ: 
Ներառում է տեսական բացատրություններ, օրինակներ, դիագրամներ և վարժություններ:
էջ 10ից 22-ը:"""),
            TextbookPage(11, "Գլուխ 11: Environmental Science Textbook - Մաս 11", 
                """Այս էջը պարունակում է մանրամասն նյութ environmental science textbookի վերաբերյալ: 
Ներառում է տեսական բացատրություններ, օրինակներ, դիագրամներ և վարժություններ:
էջ 11ից 22-ը:"""),
            TextbookPage(12, "Գլուխ 12: Environmental Science Textbook - Մաս 12", 
                """Այս էջը պարունակում է մանրամասն նյութ environmental science textbookի վերաբերյալ: 
Ներառում է տեսական բացատրություններ, օրինակներ, դիագրամներ և վարժություններ:
էջ 12ից 22-ը:"""),
            TextbookPage(13, "Գլուխ 13: Environmental Science Textbook - Մաս 13", 
                """Այս էջը պարունակում է մանրամասն նյութ environmental science textbookի վերաբերյալ: 
Ներառում է տեսական բացատրություններ, օրինակներ, դիագրամներ և վարժություններ:
էջ 13ից 22-ը:"""),
            TextbookPage(14, "Գլուխ 14: Environmental Science Textbook - Մաս 14", 
                """Այս էջը պարունակում է մանրամասն նյութ environmental science textbookի վերաբերյալ: 
Ներառում է տեսական բացատրություններ, օրինակներ, դիագրամներ և վարժություններ:
էջ 14ից 22-ը:"""),
            TextbookPage(15, "Գլուխ 15: Environmental Science Textbook - Մաս 15", 
                """Այս էջը պարունակում է մանրամասն նյութ environmental science textbookի վերաբերյալ: 
Ներառում է տեսական բացատրություններ, օրինակներ, դիագրամներ և վարժություններ:
էջ 15ից 22-ը:"""),
            TextbookPage(16, "Գլուխ 16: Environmental Science Textbook - Մաս 16", 
                """Այս էջը պարունակում է մանրամասն նյութ environmental science textbookի վերաբերյալ: 
Ներառում է տեսական բացատրություններ, օրինակներ, դիագրամներ և վարժություններ:
էջ 16ից 22-ը:"""),
            TextbookPage(17, "Գլուխ 17: Environmental Science Textbook - Մաս 17", 
                """Այս էջը պարունակում է մանրամասն նյութ environmental science textbookի վերաբերյալ: 
Ներառում է տեսական բացատրություններ, օրինակներ, դիագրամներ և վարժություններ:
էջ 17ից 22-ը:"""),
            TextbookPage(18, "Գլուխ 18: Environmental Science Textbook - Մաս 18", 
                """Այս էջը պարունակում է մանրամասն նյութ environmental science textbookի վերաբերյալ: 
Ներառում է տեսական բացատրություններ, օրինակներ, դիագրամներ և վարժություններ:
էջ 18ից 22-ը:"""),
            TextbookPage(19, "Գլուխ 19: Environmental Science Textbook - Մաս 19", 
                """Այս էջը պարունակում է մանրամասն նյութ environmental science textbookի վերաբերյալ: 
Ներառում է տեսական բացատրություններ, օրինակներ, դիագրամներ և վարժություններ:
էջ 19ից 22-ը:"""),
            TextbookPage(20, "Գլուխ 20: Environmental Science Textbook - Մաս 20", 
                """Այս էջը պարունակում է մանրամասն նյութ environmental science textbookի վերաբերյալ: 
Ներառում է տեսական բացատրություններ, օրինակներ, դիագրամներ և վարժություններ:
էջ 20ից 22-ը:"""),
            TextbookPage(21, "Գլուխ 21: Environmental Science Textbook - Մաս 21", 
                """Այս էջը պարունակում է մանրամասն նյութ environmental science textbookի վերաբերյալ: 
Ներառում է տեսական բացատրություններ, օրինակներ, դիագրամներ և վարժություններ:
էջ 21ից 22-ը:"""),
            TextbookPage(22, "Գլուխ 22: Environmental Science Textbook - Մաս 22", 
                """Այս էջը պարունակում է մանրամասն նյութ environmental science textbookի վերաբերյալ: 
Ներառում է տեսական բացատրություններ, օրինակներ, դիագրամներ և վարժություններ:
էջ 22ից 22-ը:"""),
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
