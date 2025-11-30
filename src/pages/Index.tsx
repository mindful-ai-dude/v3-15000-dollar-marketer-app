
import { useState, useEffect } from "react";
import { Header } from "@/components/Header";
import { Onboarding } from "@/components/Onboarding";
import { MultiStepForm } from "@/components/MultiStepForm";
import { PromptResult } from "@/components/PromptResult";
import { BusinessInfo, OnboardingStep, StepConfig, GeneratedPrompt } from "@/types/formTypes";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { generateCustomerPersonaPrompt } from "@/utils/promptGenerator";
import { generatePersonaContent } from "@/services/geminiService";
import { ApiKeyDialog } from "@/components/ApiKeyDialog";

const onboardingSteps: OnboardingStep[] = [
  {
    title: "Save $15,000 in Marketing Costs",
    description: "By answering a few questions about your business or idea, we'll engineer custom AI strategies that will give you the same insights big companies pay $15,000 and more for.",
    action: "Continue"
  },
  {
    title: "Welcome to the 15000-dollar-marketer-app",
    description: "Your AI-powered marketing team will generate the perfect Customer Personas using Google Gemini Deep Research tools.",
    action: "Get Started"
  },
  {
    title: "Build Customer Personas that Work",
    description: "71% of successful companies have customer personas. We'll engineer data-driven personas that will save you time and money, and can assist you in achieving success.",
    action: "Let's Begin"
  }
];

const formSteps: StepConfig[] = [
  {
    id: "business-basics",
    title: "Business Basics",
    description: "Let's start with some fundamental information about your business.",
    fields: [
      {
        name: "businessName",
        label: "Business Name",
        type: "text",
        placeholder: "e.g., Bright Edge Solutions",
        required: true
      },
      {
        name: "businessType",
        label: "Business Type/Industry",
        type: "text",
        placeholder: "e.g., Digital Marketing Agency, Pet Grooming Service",
        required: true
      },
      {
        name: "productOrService",
        label: "Main Products or Services",
        type: "textarea",
        placeholder: "Describe your main offerings and what makes them special...",
        required: true
      }
    ]
  },
  {
    id: "target-audience",
    title: "Target Audience",
    description: "Tell us about the customers you're trying to reach.",
    fields: [
      {
        name: "targetAudience",
        label: "Who are your ideal customers?",
        type: "textarea",
        placeholder: "e.g., Small business owners aged 30-50 who need help with digital marketing...",
        required: true
      },
      {
        name: "location",
        label: "Geographic Location",
        type: "text",
        placeholder: "e.g., Cleveland, OH or United States or Global",
        required: true
      },
      {
        name: "painPoints",
        label: "Customer Pain Points",
        type: "textarea",
        placeholder: "What problems or challenges do your customers face that your business solves?",
        required: true
      }
    ]
  },
  {
    id: "business-strategy",
    title: "Business Strategy",
    description: "Help us understand your business goals and competitive landscape.",
    fields: [
      {
        name: "businessGoals",
        label: "Business Goals",
        type: "textarea",
        placeholder: "e.g., Increase online sales by 30%, expand to new markets...",
        required: false
      },
      {
        name: "competitorInfo",
        label: "Main Competitors",
        type: "textarea",
        placeholder: "List your main competitors and what makes you different...",
        required: false
      },
      {
        name: "uniqueSellingProposition",
        label: "Unique Selling Proposition",
        type: "textarea",
        placeholder: "What makes your business special or different from competitors?",
        required: false
      }
    ]
  },
  {
    id: "marketing-details",
    title: "Marketing Details",
    description: "Tell us about your marketing approach and any additional information.",
    fields: [
      {
        name: "marketingChannels",
        label: "Marketing Channels",
        type: "checkbox",
        options: ["Social Media", "Email Marketing", "Content/Blog", "Paid Ads", "SEO", "Events/Webinars", "Direct Mail", "Partnerships"],
        required: false
      },
      {
        name: "additionalContext",
        label: "Additional Context",
        type: "textarea",
        placeholder: "Any other information that might help generate better prompts for your business...",
        required: false
      }
    ]
  }
];

const Index = () => {
  const [showOnboarding, setShowOnboarding] = useState(true);
  const [formData, setFormData] = useState<BusinessInfo | null>(null);
  const [generatedPrompts, setGeneratedPrompts] = useState<GeneratedPrompt | null>(null);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<"full" | "persona">("persona");
  
  // API Key State
  const [apiKey, setApiKey] = useState<string>("");
  const [showApiKeyDialog, setShowApiKeyDialog] = useState(false);

  useEffect(() => {
    // Check local storage for key on load
    const storedKey = localStorage.getItem("gemini_api_key");
    if (storedKey) {
      setApiKey(storedKey);
    } else {
      setShowApiKeyDialog(true);
    }
  }, []);

  const handleSaveApiKey = (key: string) => {
    localStorage.setItem("gemini_api_key", key);
    setApiKey(key);
    setShowApiKeyDialog(false);
    toast.success("API Key saved successfully!");
  };

  const handleOnboardingComplete = () => {
    setShowOnboarding(false);
  };

  const handleFormComplete = (data: BusinessInfo) => {
    setFormData(data);
    generatePersona(data);
  };

  const generatePersona = async (data: BusinessInfo) => {
    if (!apiKey) {
      setShowApiKeyDialog(true);
      return;
    }

    setLoading(true);
    setGeneratedPrompts(null);

    try {
      // Generate the prompt string locally
      const prompt = generateCustomerPersonaPrompt(
        data.productOrService,
        data.targetAudience,
        data.competitorInfo
      );

      // Call the Gemini API directly from the frontend using the dynamic key
      const content = await generatePersonaContent(prompt, apiKey);

      setGeneratedPrompts({
        full: "Full playbook generation coming soon in next update.",
        persona: content || "No content generated.",
      });
      
      setActiveTab("persona");
      window.scrollTo({ top: 0, behavior: "smooth" });

    } catch (error) {
      console.error("Error generating content:", error);
      toast.error("Failed to generate strategy. Please check your API Key and try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleBackToForm = () => {
    setFormData(null);
    setGeneratedPrompts(null);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <div className="absolute inset-0 bg-dark-purple-gradient opacity-5 pointer-events-none -z-10" />

      <ApiKeyDialog isOpen={showApiKeyDialog} onSave={handleSaveApiKey} />

      <Header />

      <main className="flex-grow flex flex-col items-center justify-center p-4 sm:p-6">
        <div className="container max-w-4xl">
          {loading ? (
             <Card className="w-full max-w-2xl mx-auto text-center p-8">
               <Loader2 className="h-12 w-12 animate-spin text-brand-purple mx-auto mb-4" />
               <CardTitle>Generating Your Customer Personas...</CardTitle>
               <CardDescription>Please wait a moment while Gemini 3.0 Pro creates your custom personas.</CardDescription>
             </Card>
          ) : showOnboarding ? (
            <Onboarding steps={onboardingSteps} onComplete={handleOnboardingComplete} />
          ) : formData ? (
            <div className="space-y-6">
              <div className="text-center mb-6">
                <h2 className="text-2xl font-bold mb-2">Your AI Strategy is Ready!</h2>
                <p className="text-muted-foreground">
                  Below is the comprehensive research and strategy generated by Gemini.
                </p>
              </div>

              <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as "full" | "persona")} className="w-full">
                <TabsList className="grid grid-cols-2 mb-4">
                  <TabsTrigger value="persona">Customer Persona Focus</TabsTrigger>
                  <TabsTrigger value="full" disabled>Full Marketing Playbook</TabsTrigger>
                </TabsList>
                <TabsContent value="persona" className="mt-0">
                  {generatedPrompts && <PromptResult promptText={generatedPrompts.persona} onBack={handleBackToForm} />}
                </TabsContent>
                <TabsContent value="full" className="mt-0">
                  {generatedPrompts && <PromptResult promptText={generatedPrompts.full} onBack={handleBackToForm} />}
                </TabsContent>
              </Tabs>

              <div className="bg-secondary/50 rounded-xl p-6 mt-6">
                <h3 className="text-lg font-medium mb-2">Next Steps:</h3>
                <ol className="list-decimal pl-5 space-y-2">
                  <li>Review the generated strategy above.</li>
                  <li>Copy the content using the "Copy to Clipboard" button.</li>
                  <li>Save it to your documents or use it as a base for further refinement with AI tools.</li>
                </ol>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="text-center mb-6">
                <h1 className="text-3xl font-bold mb-2">Build Your AI Research Strategy</h1>
                <p className="text-muted-foreground">
                  Answer these questions about your business to generate a custom AI research strategy
                </p>
              </div>
              <MultiStepForm steps={formSteps} onComplete={handleFormComplete} />
            </div>
          )}
        </div>
      </main>

      <footer className="p-4 text-center text-muted-foreground">
        <p>PromptPro AI Marketing Assistant © {new Date().getFullYear()}</p>
      </footer>
    </div>
  );
};

export default Index;
