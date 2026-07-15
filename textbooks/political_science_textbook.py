"""
Political Science Textbook
University-level textbook with 34 pages
"""

class TextbookPage:
    def __init__(self, page_number, title, content):
        self.page_number = page_number
        self.title = title
        self.content = content

class PoliticalScienceTextbook:
    def __init__(self):
        self.title = "Political Science Textbook"
        self.total_pages = 34
        self.pages = self._generate_pages()
    
    def _generate_pages(self):
        pages_data = [
            TextbookPage(1, "Գլուխ 1: Political Science Textbook - Մաս 1", 
                """Այս էջը պարունակում է մանրամասն նյութ political science textbookի վերաբերյալ: 
Ներառում է տեսական բացատրություններ, օրինակներ, դիագրամներ և վարժություններ:
էջ 1ից 34-ը:"""),
            TextbookPage(2, "Գլուխ 2: Political Science Textbook - Մաս 2", 
                """Այս էջը պարունակում է մանրամասն նյութ political science textbookի վերաբերյալ: 
Ներառում է տեսական բացատրություններ, օրինակներ, դիագրամներ և վարժություններ:
էջ 2ից 34-ը:"""),
            TextbookPage(3, "Գլուխ 3: Political Science Textbook - Մաս 3", 
                """Այս էջը պարունակում է մանրամասն նյութ political science textbookի վերաբերյալ: 
Ներառում է տեսական բացատրություններ, օրինակներ, դիագրամներ և վարժություններ:
էջ 3ից 34-ը:"""),
            TextbookPage(4, "Գլուխ 4: Political Science Textbook - Մաս 4", 
                """Այս էջը պարունակում է մանրամասն նյութ political science textbookի վերաբերյալ: 
Ներառում է տեսական բացատրություններ, օրինակներ, դիագրամներ և վարժություններ:
էջ 4ից 34-ը:"""),
            TextbookPage(5, "Գլուխ 5: Political Science Textbook - Մաս 5", 
                """Այս էջը պարունակում է մանրամասն նյութ political science textbookի վերաբերյալ: 
Ներառում է տեսական բացատրություններ, օրինակներ, դիագրամներ և վարժություններ:
էջ 5ից 34-ը:"""),
            TextbookPage(6, "Գլուխ 6: Political Science Textbook - Մաս 6", 
                """Այս էջը պարունակում է մանրամասն նյութ political science textbookի վերաբերյալ: 
Ներառում է տեսական բացատրություններ, օրինակներ, դիագրամներ և վարժություններ:
էջ 6ից 34-ը:"""),
            TextbookPage(7, "Գլուխ 7: Political Science Textbook - Մաս 7", 
                """Այս էջը պարունակում է մանրամասն նյութ political science textbookի վերաբերյալ: 
Ներառում է տեսական բացատրություններ, օրինակներ, դիագրամներ և վարժություններ:
էջ 7ից 34-ը:"""),
            TextbookPage(8, "Գլուխ 8: Political Science Textbook - Մաս 8", 
                """Այս էջը պարունակում է մանրամասն նյութ political science textbookի վերաբերյալ: 
Ներառում է տեսական բացատրություններ, օրինակներ, դիագրամներ և վարժություններ:
էջ 8ից 34-ը:"""),
            TextbookPage(9, "Գլուխ 9: Political Science Textbook - Մաս 9", 
                """Այս էջը պարունակում է մանրամասն նյութ political science textbookի վերաբերյալ: 
Ներառում է տեսական բացատրություններ, օրինակներ, դիագրամներ և վարժություններ:
էջ 9ից 34-ը:"""),
            TextbookPage(10, "Գլուխ 10: Political Science Textbook - Մաս 10", 
                """Այս էջը պարունակում է մանրամասն նյութ political science textbookի վերաբերյալ: 
Ներառում է տեսական բացատրություններ, օրինակներ, դիագրամներ և վարժություններ:
էջ 10ից 34-ը:"""),
            TextbookPage(11, "Գլուխ 11: Political Science Textbook - Մաս 11", 
                """Այս էջը պարունակում է մանրամասն նյութ political science textbookի վերաբերյալ: 
Ներառում է տեսական բացատրություններ, օրինակներ, դիագրամներ և վարժություններ:
էջ 11ից 34-ը:"""),
            TextbookPage(12, "Գլուխ 12: Political Science Textbook - Մաս 12", 
                """Այս էջը պարունակում է մանրամասն նյութ political science textbookի վերաբերյալ: 
Ներառում է տեսական բացատրություններ, օրինակներ, դիագրամներ և վարժություններ:
էջ 12ից 34-ը:"""),
            TextbookPage(13, "Գլուխ 13: Political Science Textbook - Մաս 13", 
                """Այս էջը պարունակում է մանրամասն նյութ political science textbookի վերաբերյալ: 
Ներառում է տեսական բացատրություններ, օրինակներ, դիագրամներ և վարժություններ:
էջ 13ից 34-ը:"""),
            TextbookPage(14, "Գլուխ 14: Political Science Textbook - Մաս 14", 
                """Այս էջը պարունակում է մանրամասն նյութ political science textbookի վերաբերյալ: 
Ներառում է տեսական բացատրություններ, օրինակներ, դիագրամներ և վարժություններ:
էջ 14ից 34-ը:"""),
            TextbookPage(15, "Գլուխ 15: Political Science Textbook - Մաս 15", 
                """Այս էջը պարունակում է մանրամասն նյութ political science textbookի վերաբերյալ: 
Ներառում է տեսական բացատրություններ, օրինակներ, դիագրամներ և վարժություններ:
էջ 15ից 34-ը:"""),
            TextbookPage(16, "Գլուխ 16: Political Science Textbook - Մաս 16", 
                """Այս էջը պարունակում է մանրամասն նյութ political science textbookի վերաբերյալ: 
Ներառում է տեսական բացատրություններ, օրինակներ, դիագրամներ և վարժություններ:
էջ 16ից 34-ը:"""),
            TextbookPage(17, "Գլուխ 17: Political Science Textbook - Մաս 17", 
                """Այս էջը պարունակում է մանրամասն նյութ political science textbookի վերաբերյալ: 
Ներառում է տեսական բացատրություններ, օրինակներ, դիագրամներ և վարժություններ:
էջ 17ից 34-ը:"""),
            TextbookPage(18, "Գլուխ 18: Political Science Textbook - Մաս 18", 
                """Այս էջը պարունակում է մանրամասն նյութ political science textbookի վերաբերյալ: 
Ներառում է տեսական բացատրություններ, օրինակներ, դիագրամներ և վարժություններ:
էջ 18ից 34-ը:"""),
            TextbookPage(19, "Գլուխ 19: Political Science Textbook - Մաս 19", 
                """Այս էջը պարունակում է մանրամասն նյութ political science textbookի վերաբերյալ: 
Ներառում է տեսական բացատրություններ, օրինակներ, դիագրամներ և վարժություններ:
էջ 19ից 34-ը:"""),
            TextbookPage(20, "Գլուխ 20: Political Science Textbook - Մաս 20", 
                """Այս էջը պարունակում է մանրամասն նյութ political science textbookի վերաբերյալ: 
Ներառում է տեսական բացատրություններ, օրինակներ, դիագրամներ և վարժություններ:
էջ 20ից 34-ը:"""),
            TextbookPage(21, "Գլուխ 21: Political Science Textbook - Մաս 21", 
                """Այս էջը պարունակում է մանրամասն նյութ political science textbookի վերաբերյալ: 
Ներառում է տեսական բացատրություններ, օրինակներ, դիագրամներ և վարժություններ:
էջ 21ից 34-ը:"""),
            TextbookPage(22, "Գլուխ 22: Political Science Textbook - Մաս 22", 
                """Այս էջը պարունակում է մանրամասն նյութ political science textbookի վերաբերյալ: 
Ներառում է տեսական բացատրություններ, օրինակներ, դիագրամներ և վարժություններ:
էջ 22ից 34-ը:"""),
            TextbookPage(23, "Գլուխ 23: Political Science Textbook - Մաս 23", 
                """Այս էջը պարունակում է մանրամասն նյութ political science textbookի վերաբերյալ: 
Ներառում է տեսական բացատրություններ, օրինակներ, դիագրամներ և վարժություններ:
էջ 23ից 34-ը:"""),
            TextbookPage(24, "Գլուխ 24: Political Science Textbook - Մաս 24", 
                """Այս էջը պարունակում է մանրամասն նյութ political science textbookի վերաբերյալ: 
Ներառում է տեսական բացատրություններ, օրինակներ, դիագրամներ և վարժություններ:
էջ 24ից 34-ը:"""),
            TextbookPage(25, "Գլուխ 25: Political Science Textbook - Մաս 25", 
                """Այս էջը պարունակում է մանրամասն նյութ political science textbookի վերաբերյալ: 
Ներառում է տեսական բացատրություններ, օրինակներ, դիագրամներ և վարժություններ:
էջ 25ից 34-ը:"""),
            TextbookPage(26, "Գլուխ 26: Political Science Textbook - Մաս 26", 
                """Այս էջը պարունակում է մանրամասն նյութ political science textbookի վերաբերյալ: 
Ներառում է տեսական բացատրություններ, օրինակներ, դիագրամներ և վարժություններ:
էջ 26ից 34-ը:"""),
            TextbookPage(27, "Գլուխ 27: Political Science Textbook - Մաս 27", 
                """Այս էջը պարունակում է մանրամասն նյութ political science textbookի վերաբերյալ: 
Ներառում է տեսական բացատրություններ, օրինակներ, դիագրամներ և վարժություններ:
էջ 27ից 34-ը:"""),
            TextbookPage(28, "Գլուխ 28: Political Science Textbook - Մաս 28", 
                """Այս էջը պարունակում է մանրամասն նյութ political science textbookի վերաբերյալ: 
Ներառում է տեսական բացատրություններ, օրինակներ, դիագրամներ և վարժություններ:
էջ 28ից 34-ը:"""),
            TextbookPage(29, "Գլուխ 29: Political Science Textbook - Մաս 29", 
                """Այս էջը պարունակում է մանրամասն նյութ political science textbookի վերաբերյալ: 
Ներառում է տեսական բացատրություններ, օրինակներ, դիագրամներ և վարժություններ:
էջ 29ից 34-ը:"""),
            TextbookPage(30, "Գլուխ 30: Political Science Textbook - Մաս 30", 
                """Այս էջը պարունակում է մանրամասն նյութ political science textbookի վերաբերյալ: 
Ներառում է տեսական բացատրություններ, օրինակներ, դիագրամներ և վարժություններ:
էջ 30ից 34-ը:"""),
            TextbookPage(31, "Գլուխ 31: Political Science Textbook - Մաս 31", 
                """Այս էջը պարունակում է մանրամասն նյութ political science textbookի վերաբերյալ: 
Ներառում է տեսական բացատրություններ, օրինակներ, դիագրամներ և վարժություններ:
էջ 31ից 34-ը:"""),
            TextbookPage(32, "Գլուխ 32: Political Science Textbook - Մաս 32", 
                """Այս էջը պարունակում է մանրամասն նյութ political science textbookի վերաբերյալ: 
Ներառում է տեսական բացատրություններ, օրինակներ, դիագրամներ և վարժություններ:
էջ 32ից 34-ը:"""),
            TextbookPage(33, "Գլուխ 33: Political Science Textbook - Մաս 33", 
                """Այս էջը պարունակում է մանրամասն նյութ political science textbookի վերաբերյալ: 
Ներառում է տեսական բացատրություններ, օրինակներ, դիագրամներ և վարժություններ:
էջ 33ից 34-ը:"""),
            TextbookPage(34, "Գլուխ 34: Political Science Textbook - Մաս 34", 
                """Այս էջը պարունակում է մանրամասն նյութ political science textbookի վերաբերյալ: 
Ներառում է տեսական բացատրություններ, օրինակներ, դիագրամներ և վարժություններ:
էջ 34ից 34-ը:"""),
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
