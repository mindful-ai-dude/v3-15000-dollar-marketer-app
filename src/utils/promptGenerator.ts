export const generateCustomerPersonaPrompt = (
  productOrService: string,
  targetAudience: string,
  keyCompetitors: string
): string => {
  return `
You are a deep-research, psychological marketing analyst, expertly versed in the frameworks of Seth Godin, Gary Vaynerchuk, and Kieran Flanagan. Your task is to generate 3 distinct, highly detailed customer personas for the product/service: "${productOrService}" targeting the audience: "${targetAudience}". The key competitors are: "${keyCompetitors}".

I need a minimum of 3, maximum of 4 distinct personas. For EACH persona, provide:

1. A unique, memorable name and job title
2. Detailed demographic information (income range, education level, family status, etc.)
3. Psychographic profile (values, goals, interests, lifestyle choices)
4. Their specific pain points, challenges, and frustrations related to our offerings
5. Their goals and desires that our products/services could help fulfill
6. The exact language, phrases, and questions they use when discussing their needs
7. Their information sources, preferred social platforms, and online behavior
8. Objections or hesitations they might have about purchasing
9. A representative quote that captures their perspective
10. Decision-making factors that would influence their purchase
11. Counter-intuitive insights about this persona that most marketers would miss
12. How this persona fits into Seth Godin's concept of tribes
13. How Gary Vaynerchuk would recommend engaging with this persona
14. How Kieran Flanagan would approach converting this persona into a customer

The goal is to create highly specific, realistic personas based on real data from your deep research that I can use as the foundation for targeted marketing strategies. Avoid standard best practices and generic persona templates. Instead, give me truly differentiated insights that would make my customer understanding unique in the market.

Please provide enough detail that I could recognize these personas in real life and craft messaging that speaks directly to them.

Thank you for conducting this extensive research!
`.trim();
};