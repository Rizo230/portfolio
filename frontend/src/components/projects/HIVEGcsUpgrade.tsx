import { ProjectCard } from "@/components/ProjectGrid";

const project = {
  title: "HIVE Ground Control Station Upgrade",
  category: "Project Management and Consulting",
  description:
    "Project management and consulting for the upgrade of the RMIT High Velocity Rocketry Team's Ground Control Station software.",
  skills: [
    "Project management",
    "Consulting",
    "Agile Development",
    "Stakeholder Engagement",
    "Requirements Analysis",
    "Software Engineering",
  ],
  theme: "teal",
} as const;

const metrics = [
  { value: 4, label: "Team members", detail: "I took on the project manager role." },
  { value: 9, label: "Weeks", detail: "From our first client meeting to handover." },
  { value: 3, label: "Sprints", detail: "Each with time for review and testing." },
  { value: 2, label: "Key HIVE teams", detail: "Ground Control and Propulsion." },
];

const sprintPlan = [
  "Get to know SOTERIA and prioritise the moving map and propulsion data.",
  "Review core feature prototypes with HIVE and hand them over to be used at AURC, and adjust the plan to deliver the remaining work.",
  "Verify changes, finish the operating guides and prepare for handover.",
];

export default function HIVEGcsUpgrade() {
  return (
    <ProjectCard {...project}>
      <p className="portfolio-projects-detail-copy">
        I can’t say I expected to be working on software for a rocket when I
        started my computer science degree, let alone managing the project.
        {"\n\n"}
        Until my final-year capstone at RMIT, my biggest concern in most
        group projects was getting my part of the code to work. This time I
        had to work out how five (quickly reduced to four) of us were going to build something together
        that people would still be using after we’d handed in our last
        assignment. Getting to sit down and work with my team to deliver something useful, that we truly claim as our own, turned out to be
        one of my favourite parts of the whole course.
      </p>

      <div className="portfolio-projects-case-study">
        <section className="portfolio-projects-case-block portfolio-projects-overview">
          <h3>The project</h3>
          <p>
            HIVE is RMIT’s High Velocity Rocket Team. They design, build and
            launch rockets, and use a ground control station called SOTERIA
            to monitor them during testing, launch and flight. It takes
            measurements sent back by the rocket and displays them for the
            engineers on the ground.
          </p>
          <p>
            The existing software had no way to display the rocket&apos;s position and telemetry, and the Propulsion team couldn’t see all the readings
            they needed. Even when the data was there, operators sometimes
            had to switch between screens to piece together what was happening
            during chaotic and sometimes unpredictable launches (and explosions).
          </p>
          <p>
            We had nine weeks to extend SOTERIA. That meant getting familiar
            with both the existing codebase and a field of engineering that
            was new to us, all before we could even think about what and how we actually needed to build.
          </p>
        </section>

        <dl className="portfolio-projects-metrics portfolio-projects-overview-metrics">
          {metrics.map(({ value, label, detail }) => (
            <div key={label} className="flex flex-col">
              <dt>{label}</dt>
              <dd className="portfolio-projects-metric-value order-first">{value}</dd>
              <dd className="portfolio-projects-metric-detail">{detail}</dd>
            </div>
          ))}
        </dl>

        <section className="portfolio-projects-case-block col-span-full">
          <h3>Managing the project</h3>
          <p>
            In previous group projects we’d usually split up the work fairly
            early on. This project was different, however, we had to follow the strict roles of PM, 
            BA UX and Dev, and we where monitored to ensure each person was focusing on thier role. As a group, 
            we decided that i would take the position of project manager, and as HIVE’s main point of contact, I quickly realised how
            much we had to figure out before build the plan and allocate work. I led our weekly team, supervisor and
            client meetings and worked with our business analyst to agree on
            what we could deliver in nine weeks. We broke each request down
            into smaller tasks and wrote acceptance criteria so we’d know
            how to check the result with HIVE.
          </p>

          <p>
            Another layer of difficulty for me in particular was the resposibility of managing the team. 
            I had to make sure that everyone was on track, and that we were all working towards the same goal. 
            I was the final decision maker and the point of contact between the team, HIVE, supervisors and assesors, with submission being my responsibility solely. Furthermore, this wasnt a typical project that we could just forget once completed,
            it was a project that would be used by HIVE for years to come. This meant that if there where any issues or mistakes, 
            I was the one accountable, and they would not only affect me, but my entire team and HIVE as well. 
            This was a lot of pressure, but it was also a great learning experience for me, and I am so grateful for the opportunity 
            to have been able to manage this project. It provided an opportunity for so much personal and professional growth and development, 
            and I am so proud of what we were able to accomplish as a team.
          </p>

          <p>
            Before each progress review, I coordinated peer reviews and
            testing against our acceptance criteria. I presented our progress
            to HIVE and our university supervisor, kept the project
            documentation up to date and organised the final handover.
          </p>
          <p>
            I planned a three sprint hybrid agile waterfall development model 
            around everyone’s commitments and HIVE’s schedule for testing and competition.
            I used Microsoft Planner to track who was working on what, and
            Gantt charts to see where a delay would hold someone else up.
            Our team meetings gave me a chance to catch those clashes and
            move work around while we still had time.
          </p>
          <p>
            This Hybrid approach was very important for the team. We had lots 
            of unknowns going into the project, and where keenly aware that any 
            decisions would have to be reviewed and likely changed by multiple members of HIVE 
            before we could implement anything. This made it imperative that we stay 
            flexible and ready to piviot where necessary. 
            Another consideration however, was the strict timeline of the 
            assignment and the upcoming Australian Universities Rocketry Competition (AURC). 
            We found that a hybrid approach allowed us to be flexible and agile, while still
            keeping the project on track and meeting the strict deadlines. 
          </p>
          <h4>The critical week</h4>
          <p>
           The AURC comnpetition was scheduled for week five of the project, and the 
           client had requested a working prototype of some of the features by this time.
           The decision of which features to focus on for the competition was left up to the team, 
           and we had to make sure that it was something we could deliver on time.
           I also wanted to make sure that it was something that would be useful to the client.
          </p>

          <p>
           We decided to prioritise the most difficult and most critical challenges first, being the 
           moving map and the propulsion telemetry. My team had identified these early on 
           as the most important features to the client, and we wanted to make sure that we 
           could deliver them on time. These weren&apos;t just chosen because they were the most flashy and important things to impress the client,
           but also because they were the most difficult and challenging features to implement. If we could deliver on these, 
           then we knew we would be able to deliver on the rest of the features with relative ease.
          </p>

          <p>
           By the end of week four, we had a working prototype of both the moving map and the propulsion telemetry. We were able to present the prototypes 
           and test them with the client to ensure they were functional up to their standards before they were finally handed over.
           At AURC, the upgraded SOTERIA was used to monitor the rocket during the competition, and it performed flawlessly.
           The Rockets trajectory was tracked live on the moving map, and the propulsion telemetry was displayed in real time.
           The team considered these results a huge success, and the client was very happy with the work we had done.
           With the critical week behind us, we were able to focus on implementing the remaining features, while constantly 
           iterating and refining new designs according to feedback and new requirements from the client.
          </p>
          
          <ol className="portfolio-projects-pipeline md:grid-cols-3! max-md:grid-cols-1!">
            {sprintPlan.map((focus, index) => (
              <li key={focus}>
                <span>Sprint 0{index + 1}</span>
                {focus}
              </li>
            ))}
          </ol>
        </section>

        <section className="portfolio-projects-case-block">
          <h3>Working with HIVE</h3>
          <p>
            HIVE knew considerably more about aerospace engineering than we
            did. I spent time reading up on the terminology, but I found the most
            useful thing I could do was ask someone to walk me
            through a launch. What were they looking at? What decision would
            they make from that reading?
          </p>
          <p>
            Ground Control could explain when they needed to change views,
            while Propulsion could tell us which measurements they needed
            to see together. Showing both teams early prototypes gave them
            something concrete to respond to. Each demo was a chance to
            find out where I’d made an false assumption, and with my with 
            my shallow depth of knowledge of rockets, this happened alot, especially in the early weeks.
          </p>
          <p>
            The thing that helped me build relationships with and understand the needs of HIVE the most was the opportunity to attend a test launch. 
            I was able to see first hand how the software was used in a real world scenario, and how the engineers interacted with it. 
            This allowed me to get a far more solid and wholistic view of the team, rocket and software, and how they all interacted.
            Going out and experiencing what a user would experience helped me understand the needs of the client the most, and allowed me to make far better decisions on how to implement features and designs.
          </p>
        </section>

        <section className="portfolio-projects-case-block">
          <h3>Working example:</h3>
          <h4>When should the screen change?</h4>
          <ol className="portfolio-projects-pipeline grid-cols-1!">
            <li>
              <span>Initial proposal</span>
              Switch views automatically as launch events occur so operators
              can keep their hands off the navigation controls.
            </li>
            <li>
              <span>After HIVE’s feedback and team discussion</span>
              Switch only when the operator presses the rocket ignition button, giving
              them control over exactly when the view changes, without overwhelming them with too many options at the critical moment.
            </li>
          </ol>
          <p>
            I took that decision back to the team, updated the acceptance
            criteria and revised the planned work. We could have automated
            every transition perfectly, however the chaotic environment of 
            a rocket launch made this impractical for the operators to follow
          </p>
        </section>

        <section className="portfolio-projects-case-block portfolio-projects-charts-block is-wide">
          <h3>Inside the proposed upgrade</h3>
          <div className="portfolio-projects-charts">
            <figure>
              <svg className="w-full" viewBox="0 0 360 152" aria-hidden="true">
                <defs>
                  <pattern id="hive-grid" width="24" height="24" patternUnits="userSpaceOnUse">
                    <path d="M24 0H0V24" fill="none" stroke="currentColor" opacity=".13" />
                  </pattern>
                </defs>
                <rect width="360" height="152" fill="url(#hive-grid)" />
                <path d="M137 100 Q210 104 265 40" fill="none" stroke="var(--accent)" strokeDasharray="5 4" strokeWidth="2" />
                <circle cx="265" cy="40" r="14" fill="var(--accent)" opacity=".2" />
                <circle cx="265" cy="40" r="6" fill="var(--accent)" />
                <g fill="currentColor" fontSize="12" fontWeight="700">
                  <circle cx="43" cy="60" r="5" />
                  <text x="23" y="44">Ground control</text>
                  <rect x="132" y="95" width="10" height="10" />
                  <text x="99" y="125">Launch pad</text>
                  <text x="285" y="44">Rocket</text>
                </g>
              </svg>
              <figcaption>
                Moving map concept
                <span className="mt-2 block font-normal text-muted leading-relaxed">
                  Track the rocket live relative to the pad and ground control
                  to help with recovery. Include instructions for retrieving
                  and preparing the maps before launch.
                </span>
              </figcaption>
            </figure>
            <figure>
              <svg className="w-full" viewBox="0 0 360 152" aria-hidden="true">
                <g fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M65 31v78m-5-9 5 9 5-9M156 31v78m-5-9 5 9 5-9" opacity=".4" />
                  <path d="M40 50q-7 10-7 18v34h14V68q0-8-7-18ZM127 60v33m-7 0h14v30h-14zM259 65v29m-7 0h14v29h-14z" />
                  <path d="M106 39l21 21 21-21m-28 0 7 21 7-21M213 38l46 27 46-27m-65 0 19 27 19-27" />
                </g>
                <path fill="var(--accent)" d="M106 39a21 19 0 0 1 42 0q-7-6-14 0-7-6-14 0-7-6-14 0M213 38a46 28 0 0 1 92 0q-14-9-27 0-19-9-38 0-13-9-27 0" />
              </svg>
              <figcaption>
                Recovery sequence concept
                <span className="mt-2 block font-normal text-muted leading-relaxed">
                  Show parachute deployment on a 3D rocket model so operators
                  can follow the recovery sequence at a glance.
                </span>
              </figcaption>
            </figure>
          </div>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <div>
              <h4 className="font-bold">Propulsion telemetry</h4>
              <p>
                We worked with Propulsion to identify the missing readings
                and where they’d be most useful alongside the measurements
                the team already monitored.
              </p>
            </div>
            <div>
              <h4 className="font-bold">Nitrous oxide phase diagram</h4>
              <p>
                Plotting live pressure and temperature together on a phase
                diagram would help operators interpret the physical state of
                the oxidiser without comparing two separate readouts.
              </p>
            </div>
          </div>
        </section>


        <section className="portfolio-projects-case-block">
          <h3>Final review and handover</h3>
          <p>
            By the second-to-last week of the project, we’d met every
            requirement we’d identified for the SOTERIA upgrade. That left
            us roughly a week and a half dedicated solely to reviewing the completed work and
            preparing for the final handover.
          </p>
          <p>
            We checked the changes against our acceptance criteria on our
            own, then walked through them with HIVE. Those final demos gave
            the engineers a chance to talk us through how the updated
            interface would fit into a launch.
          </p>
          <p>
            I brought the project documentation and operating tutorials
            together for the handover. We’d spent
            the start of our semester figuring out someone else’s software,
            so I wanted the next group of HIVE members to have a clear
            place to start.
          </p>
        </section>

        <section className="portfolio-projects-reflection">
          <h3>Key Learnings</h3>
          <p>
            Going into this project, I was probably most excited about the
            rocket. By the end, I was almost looking forward to the meetings. I don’t
            think I’d have predicted that one either. Being able to deliver something where I can be very proud of the final product, and that is
            genuinely useful to a client was a new and incredibly rewarding experience. 
          </p>
          <p>
            Overall this project was a great learning opportunity for me. 
            I learned a lot about project management, working with clients,
            and how to work effectively in and lead a team. 
            My leadership, communication and problem-solving skills, along with my ability to understand the 
            complex technical requirements of rocketry, were all put under immense pressure. Yet instead of cracking under that pressure, I thrived.
          </p>
          <p>
            I can proudly say I successfully led the team to a high distinction level result, and that the final product was a massive success with the client.
            This project has encouraged me to pursue a career in project management and consulting, and I am excited to see where this experience will take me in the future.
          </p>
        </section>
      </div>
    </ProjectCard>
  );
}
