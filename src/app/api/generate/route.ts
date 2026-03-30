import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

const getClient = () => new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || "sk-placeholder",
  baseURL: "https://api.deepseek.com/v1",
});

export async function POST(req: NextRequest) {
  try {
    const { technologyArea, productDescription, keyFeatures, jurisdictions, stage } = await req.json();

    if (!technologyArea) {
      return NextResponse.json({ error: "Technology area is required" }, { status: 400 });
    }

    const prompt = `You are an expert patent attorney and technology landscape analyst. Generate a comprehensive patent landscape analysis and freedom-to-operate assessment.

**Technology Area:** ${technologyArea}
**Product Description:** ${productDescription || "Not provided"}
**Key Features:** ${keyFeatures || "Not provided"}
**Jurisdictions of Interest:** ${jurisdictions || "US, EU, China, Japan"}
**Development Stage:** ${stage || "Pre-commercial / R&D"}

Please generate a structured analysis including:

## 1. Technology Landscape Overview
- Current state of the art in ${technologyArea}
- Major patent holders and their portfolios
- Trend in patent filings (increasing/decreasing, timeline)
- Key technology streams and their maturity

## 2. Freedom-to-Operate (FTO) Analysis
Assess the freedom to operate based on the described product/features:
- Overall FTO risk level (Low / Medium / High)
- Key patent categories to watch
- Claim scope considerations
- Design-around opportunities

## 3. Patent Landscape Summary
### Major Patent Holders
List major players and their core patents (by technology area):
| Patent Holder | Key Patents/Patent Families | Technology Focus | Expiration |

### Filing Trend Analysis
- Patent application volume over the past decade
- Geographic distribution of filings
- Key inventors and research centers
- Emerging vs. mature patent areas

## 4. White Space Opportunities
Identify underexplored areas where patent protection may be available:
- Unclaimed method claims
- Novel applications of known technologies
- Cross-industry applications
- Open areas for differentiation

## 5. Risk Areas (Close Watch)
List patents or patent families that pose the highest risk:
| Risk Level | Patent/Application | Holder | Claims at Risk | Recommended Action |
|------------|-------------------|--------|----------------|-------------------|
| High | ... | ... | ... | ... |
| Medium | ... | ... | ... | ... |

## 6. Filing Recommendations
- Recommended jurisdictions based on market and patent activity
- Key claims to pursue (based on white space)
- Offensive and defensive patent strategy
- Prior art search recommendations

## 7. Lifecycle & Expiration Insights
- Key patents expiring in next 5-10 years
- Implications for generic/obvious design-arounds
- Extension strategies to monitor

## 8. Due Diligence Checklist
Actionable checklist for FTO clearance:
- [ ] Prior art search in ${jurisdictions}
- [ ] Freedom-to-operate opinion for each jurisdiction
- [ ] Design-around claim mapping
- [ ] Provisional patent filing for novel features
- [ ] Clearance of third-party dependencies

Note: This is an AI-generated landscape overview for strategic planning. For actual legal opinions, consult a qualified patent attorney.

Format with markdown tables and structured sections. Be specific and actionable.`;

    const client = getClient();
    const completion = await client.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        {
          role: "system",
          content: "You are an expert patent landscape analyst and intellectual property strategist. Provide thorough, legally-informed patent landscape analyses with actionable FTO guidance."
        },
        { role: "user", content: prompt }
      ],
      temperature: 0.7,
      max_tokens: 4500,
    });

    const result = completion.choices[0]?.message?.content || "No result generated.";
    return NextResponse.json({ result });
  } catch (error: any) {
    console.error("Generation error:", error);
    return NextResponse.json({ error: error?.message || "Failed to generate patent landscape" }, { status: 500 });
  }
}
