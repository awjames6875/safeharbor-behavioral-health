import Link from 'next/link'

export const metadata = { alternates: { canonical: '/locations/east-tulsa' } }

export default function EastTulsaPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-teal-600 to-teal-800 text-white py-16 page-banner">
        <div className="container mx-auto px-4">
          <h1 className="page-banner-title text-4xl md:text-5xl font-bold mb-4">
            Child & Teen Therapy in East Tulsa | Safe Harbor Behavioral Health
          </h1>
          <p className="text-xl opacity-95 max-w-3xl">
            Serving families in East Tulsa, Catoosa, and surrounding areas with comprehensive mental health services, 
            from Gathering Place to 21st and Garnett and from Sequoyah Elementary to Memorial High School.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            {/* Why East Tulsa Families Choose Us */}
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-navy-800 mb-6">
                Why East Tulsa Families Choose Safe Harbor
              </h2>
              <p className="text-gray-600 mb-4">
                East Tulsa represents the dynamic growth and cultural diversity that makes Tulsa unique. From the 
                stunning Arkansas River waterfront and the world-class Gathering Place to the diverse neighborhoods 
                along 21st Street and beyond, East Tulsa combines urban amenities with suburban comfort and cultural 
                richness. Safe Harbor Behavioral Health understands what makes East Tulsa special - the vibrant 
                multicultural community, the blend of established neighborhoods and new developments, and the balance 
                between city conveniences and community connection that characterizes this growing area.
              </p>
              <p className="text-gray-600 mb-4">
                We proudly serve families throughout the area, including neighborhoods near the Arkansas 
                River, families along major corridors like 21st Street and Garnett Road, residents of newer developments 
                near 31st and Mingo, and those in surrounding communities like Catoosa and eastern Tulsa County. We're 
                strategically positioned with easy access from major east-west routes and Highway 169, making it 
                convenient for families to coordinate therapy with work, school activities, and the recreational 
                opportunities that East Tulsa offers.
              </p>
              <p className="text-gray-600">
                Parents appreciate that we understand the East Tulsa experience - the appreciation for cultural 
                diversity and inclusive community values, the importance of both individual achievement and community 
                connection, and the unique opportunities that come from living in one of Tulsa's most dynamic and 
                fastest-growing areas. We know that East Tulsa families often choose the area for its accessibility, 
                diversity, and family-friendly amenities, and we understand the blend of opportunities and challenges 
                that come with raising children in such a vibrant, evolving community.
              </p>
            </div>

            {/* Common Mental Health Challenges */}
            <div className="mb-12 bg-cream-100 rounded-lg p-8">
              <h2 className="text-3xl font-bold text-navy-800 mb-6">
                Common Mental Health Challenges in East Tulsa
              </h2>
              <p className="text-gray-600 mb-4">
                While East Tulsa offers many advantages including diversity, growth, and opportunities, families in 
                the area may face specific challenges that can impact children's mental health. The rapid changes, 
                cultural navigation, and varying socioeconomic conditions within the area can create unique stressors 
                for young people and families.
              </p>
              
              <div className="space-y-4">
                <div className="bg-white rounded-lg p-6">
                  <h3 className="text-xl font-semibold text-teal-700 mb-3">Cultural Identity and Navigation</h3>
                  <p className="text-gray-600">
                    East Tulsa's multicultural environment, while enriching, can create challenges for children 
                    navigating multiple cultural identities, languages, and expectations. Young people may struggle 
                    with balancing family traditions and American culture, feeling caught between different worlds, 
                    or facing discrimination based on cultural background or immigration status.
                  </p>
                </div>

                <div className="bg-white rounded-lg p-6">
                  <h3 className="text-xl font-semibold text-teal-700 mb-3">Rapid Community Change and Displacement</h3>
                  <p className="text-gray-600">
                    As East Tulsa continues to develop and gentrify, some families may experience displacement, 
                    changing neighborhood dynamics, or concern about losing community character. Children may struggle 
                    with frequent moves, changing schools, or feeling disconnected from evolving neighborhoods and 
                    friend groups.
                  </p>
                </div>

                <div className="bg-white rounded-lg p-6">
                  <h3 className="text-xl font-semibold text-teal-700 mb-3">Economic Disparity and Stress</h3>
                  <p className="text-gray-600">
                    East Tulsa includes areas with varying economic conditions, from affluent river developments to 
                    working-class neighborhoods. Children may experience stress related to economic inequality, feel 
                    pressure about social class differences, or worry about family financial stability in a rapidly 
                    changing economic landscape.
                  </p>
                </div>

                <div className="bg-white rounded-lg p-6">
                  <h3 className="text-xl font-semibold text-teal-700 mb-3">Language and Educational Barriers</h3>
                  <p className="text-gray-600">
                    Some East Tulsa students may face challenges with English as a second language, feel academically 
                    behind peers, or experience stress about meeting educational expectations while managing cultural 
                    and language transitions. We provide culturally sensitive support that honors linguistic diversity 
                    while building academic confidence.
                  </p>
                </div>
              </div>
            </div>

            {/* Schools We Work With */}
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-navy-800 mb-6">
                Schools We Partner With in East Tulsa
              </h2>
              <p className="text-gray-600 mb-6">
                We maintain strong collaborative relationships with East Tulsa schools, working closely with 
                counselors, teachers, and administrators to support student success:
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-gray-50 rounded-lg p-6">
                  <h3 className="font-semibold text-navy-800 mb-3">Tulsa Public Schools</h3>
                  <ul className="space-y-2 text-gray-600">
                    <li>• Memorial High School</li>
                    <li>• East Central High School</li>
                    <li>• Sequoyah Elementary</li>
                    <li>• Cherokee Elementary</li>
                    <li>• Eisenhower Elementary</li>
                    <li>• Johnson Elementary</li>
                    <li>• Key Elementary</li>
                    <li>• Wayman Tisdale Fine Arts Academy</li>
                  </ul>
                </div>
                <div className="bg-gray-50 rounded-lg p-6">
                  <h3 className="font-semibold text-navy-800 mb-3">Area Schools & Programs</h3>
                  <ul className="space-y-2 text-gray-600">
                    <li>• Catoosa Public Schools</li>
                    <li>• Victory Christian School</li>
                    <li>• Metro Christian Academy</li>
                    <li>• Private daycare and preschool programs</li>
                    <li>• English as a Second Language (ESL) programs</li>
                    <li>• Adult education and GED centers</li>
                    <li>• Community college preparatory programs</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* How We Serve East Tulsa Families */}
            <div className="mb-12 bg-teal-50 rounded-lg p-8">
              <h2 className="text-3xl font-bold text-navy-800 mb-6">
                How We Serve East Tulsa Families
              </h2>
              <p className="text-gray-600 mb-4">
                Safe Harbor Behavioral Health serves East Tulsa families from our Tulsa
                office at 2510 East 15th Street, Suite 207, and through telehealth
                available statewide across Oklahoma.
              </p>
              <p className="text-gray-600">
                Call{' '}
                <a href="tel:+19185535746" className="text-teal-600 font-semibold hover:underline">
                  (918) 553-5746
                </a>{' '}
                to ask about same-week appointments. If you are in crisis, call or text{' '}
                <a href="tel:988" className="text-teal-600 font-semibold hover:underline">
                  988
                </a>{' '}
                at any time.
              </p>
            </div>

            {/* Community Resources */}
            <div className="mb-12 bg-teal-50 rounded-lg p-8">
              <h2 className="text-3xl font-bold text-navy-800 mb-6">
                East Tulsa Community Resources
              </h2>
              <p className="text-gray-600 mb-6">
                We connect families with local East Tulsa resources and support systems:
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold text-teal-700 mb-3">Cultural & Educational</h3>
                  <ul className="space-y-2 text-gray-600">
                    <li>• TPS ESL and multicultural support services</li>
                    <li>• Gathering Place educational programming</li>
                    <li>• Cultural centers and community organizations</li>
                    <li>• Adult education and English language programs</li>
                    <li>• Community college satellite programs</li>
                    <li>• Ethnic community centers and cultural associations</li>
                    <li>• Translation and interpretation services</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold text-teal-700 mb-3">Support Services</h3>
                  <ul className="space-y-2 text-gray-600">
                    <li>• East Tulsa community health centers</li>
                    <li>• Family & Children's Services</li>
                    <li>• Immigration legal aid organizations</li>
                    <li>• Faith community support networks (diverse denominations)</li>
                    <li>• Food banks and emergency assistance programs</li>
                    <li>• Job training and employment services</li>
                    <li>• Crisis support and emergency services</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* FAQ Section */}
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-navy-800 mb-6">
                Frequently Asked Questions - East Tulsa Families
              </h2>
              
              <div className="space-y-4">
                <div className="bg-white border border-gray-200 rounded-lg p-6">
                  <h3 className="font-semibold text-navy-800 mb-2">
                    Do you provide therapy in languages other than English?
                  </h3>
                  <p className="text-gray-600">
                    Yes! We have bilingual therapists who can provide therapy in Spanish, and we can arrange for 
                    professional interpreters for other languages when needed. We believe language should never be 
                    a barrier to accessing quality mental health care.
                  </p>
                </div>

                <div className="bg-white border border-gray-200 rounded-lg p-6">
                  <h3 className="font-semibold text-navy-800 mb-2">
                    Can you help with cultural identity and immigration-related stress?
                  </h3>
                  <p className="text-gray-600">
                    Absolutely. Our team specializes in helping individuals and families navigate cultural identity 
                    issues, immigration stress, intergenerational conflicts, and the challenges of maintaining 
                    cultural traditions while adapting to American life. We provide culturally responsive therapy 
                    that honors diverse backgrounds.
                  </p>
                </div>

                <div className="bg-white border border-gray-200 rounded-lg p-6">
                  <h3 className="font-semibold text-navy-800 mb-2">
                    Do you work with East Tulsa schools and understand diverse student needs?
                  </h3>
                  <p className="text-gray-600">
                    Yes! We work closely with TPS schools in East Tulsa and understand the diverse academic and 
                    cultural needs of students in the area. We can coordinate with ESL programs, multicultural 
                    support services, and school counselors to provide comprehensive support for students from 
                    all backgrounds.
                  </p>
                </div>

                <div className="bg-white border border-gray-200 rounded-lg p-6">
                  <h3 className="font-semibold text-navy-800 mb-2">
                    Do you accept various insurance plans and offer affordable options?
                  </h3>
                  <p className="text-gray-600">
                    Yes, we accept most insurance plans including Medicaid and SoonerCare. We also offer sliding 
                    scale fees based on income and can work with families to develop payment plans. We understand 
                    the economic challenges many immigrant and working families face and strive to make care accessible.
                  </p>
                </div>

                <div className="bg-white border border-gray-200 rounded-lg p-6">
                  <h3 className="font-semibold text-navy-800 mb-2">
                    Can you help connect families with community resources and support services?
                  </h3>
                  <p className="text-gray-600">
                    Absolutely. Our team is very familiar with East Tulsa's diverse community resources, including 
                    cultural organizations, immigration services, job training programs, and emergency assistance. 
                    We often help families navigate available resources and connect with culturally appropriate 
                    support services.
                  </p>
                </div>
              </div>
            </div>

            {/* Strong CTA */}
            <div className="bg-gradient-to-br from-teal-500 to-teal-700 rounded-lg p-8 text-white text-center">
              <h2 className="text-3xl font-bold mb-4">
                Celebrate Your Heritage While Building Your Future
              </h2>
              <p className="text-xl mb-6 opacity-95">
                Join East Tulsa families who trust Safe Harbor for culturally responsive mental health care that honors diversity and builds on community strengths.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/contact"
                  className="inline-block bg-white text-teal-600 px-8 py-4 rounded-full hover:bg-cream-100 transition-all transform hover:scale-105 font-bold text-lg shadow-lg"
                >
                  Schedule Your Consultation
                </Link>
                <a
                  href="tel:918-553-5746"
                  className="inline-block bg-transparent border-2 border-white text-white px-8 py-4 rounded-full hover:bg-white hover:text-teal-600 transition-all transform hover:scale-105 font-bold text-lg"
                >
                  Call Now: (918) 553-5746
                </a>
              </div>
              <p className="mt-6 text-sm opacity-90">
                Proudly serving East Tulsa's diverse communities from the Arkansas River to Catoosa and beyond
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
