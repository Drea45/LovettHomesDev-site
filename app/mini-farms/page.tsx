import type { Metadata } from "next";
import InterestForm from "./interest-form";

export const metadata: Metadata = {
  title: "Mini-Farms | Lovett Homes",
  description: "Learn about Mini-Farm living in Weld County and share your interest.",
};

export default function MiniFarmsPage() {
  return (
    <main className="mini-farms-page">
      <div className="page-width">
        <a className="text-link" href="/#about">&larr; Back to Lovett Homes</a>
        <header className="mini-farms-header">
          <p className="eyebrow">WELD COUNTY, COLORADO</p>
          <h1>Is a Mini-Farm right for you?</h1>
          <p>Discover the community, the lifestyle, and what it means to live in rural Weld County.</p>
        </header>

        <div className="mini-farms-content">
          <section>
            <h2>Who should buy a Mini-Farm?</h2>
            <p>
              Mini-Farms are for Urban Farmers or Suburban Homesteaders. These are people who
              have the gardening and animal care knowledge they use to provide food for themselves
              to supplement or replace food from grocery stores. The costs of living have risen, so
              industrious persons seek out more natural ways to sustainably provide nutrition.
            </p>
            <p>
              Our half acre lots encourage this lifestyle by providing greater space and resources for
              persons to develop and sustain the lifestyles they desire.
            </p>
          </section>
          <section>
            <h2>What are the benefits of living in Weld County?</h2>
            <p>
              You are 30 minutes from Denver International Airport, travelling a generally traffic-free
              Interstate-76. You are far enough away to escape city lights and enjoy the stars each night.
              Weld County is both industrial and agricultural. You will be surrounded by heavy
              technology industry employers, but you will enjoy miles of open space between your home
              and these businesses. Weld County is a farming community on the Colorado high plains,
              with distant views of the Northern Rocky Mountains amid large rolling hills and valleys.
            </p>
          </section>
          <section>
            <h2>Should you purchase in Weld County?</h2>
            <p>
              Mini-Farms are appropriate in Weld County because conveniences are distant and not
              readily available. The sounds and smells of industrial farming, oil production and heavy
              industry are prevalent. It is a place for setting down roots with the intention of living
              sustainably but still having access to jobs, shopping, an airport, and the city of Denver
              within an hour&apos;s drive.
            </p>
          </section>
          <section>
            <h2>What does it mean to live in a rural community?</h2>
            <p>
              There is little government oversight or services. You as a resident are fully responsible for
              your own home and the community around you. You are responsible for the common
              areas, the roads, the lighting, electric, water, gas, sewer and wastewater utilities. You are
              responsible for trash collection, maintenance and repairs. The community homeowner&apos;s
              association is made up of you and your fellow residents. You all are responsible for the
              costs of everything that makes life possible in your community. This is different from a city
              because there are only 200 homes in your community. That means the costs are shared by
              only 200 households, not thousands of households like a suburb or a small city. If it breaks
              you must pay to fix it. There are no state or federal funds to help you. This increases the
              importance of your neighbors. Their financial well-being can impact the whole community.
              When considering making new rules and regulations, you must consider the impact on all
              the community&apos;s residents much more intently than living in highly populated areas. You
              all rise and fall together, everyone counts.
            </p>
          </section>
          <section className="mini-farms-interest" id="interest">
            <p className="eyebrow">INTERESTED IN A MINI-FARM?</p>
            <h2>Tell us you&apos;re interested.</h2>
            <p>Share your name and email address to express interest in purchasing a Mini-Farm.</p>
            <InterestForm />
          </section>
        </div>
      </div>
    </main>
  );
}
