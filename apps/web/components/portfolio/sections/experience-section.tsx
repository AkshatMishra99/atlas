import type { ReactElement } from 'react';



import type { ExperienceEntry } from '@atlas/content';

import { Badge, Text } from '@atlas/ui';

import { Panel } from '@atlas/ui';

import { Cluster, Container, Section, Stack } from '@atlas/ui/layout';



import { SectionHeading } from '../section-heading';



interface ExperienceSectionProps {

  readonly experience: readonly ExperienceEntry[];

}



export function ExperienceSection({

  experience,

}: ExperienceSectionProps): ReactElement {

  return (

    <Section

      aria-labelledby="experience-heading"

      className="scroll-mt-20"

      id="experience"

      space="section"

    >

      <Container padding={8} width="hero">

        <Stack gap={12}>

          <SectionHeading

            description="A timeline of roles, responsibilities, and measurable outcomes."

            id="experience-heading"

            label="Experience"

            title="Where I've worked"

          />



          <ol className="ml-1.5 border-l border-border-default">

            {experience.map((entry, index) => (

              <li

                className={`relative pl-6 ${index < experience.length - 1 ? 'pb-10' : ''}`}

                key={entry.id}

              >

                <span

                  aria-hidden="true"

                  className="absolute -left-1.5 top-2 size-3 rounded-full border-2 border-accent-primary bg-surface-primary"

                />

                <Panel>

                  <Panel.Header>

                    <Stack gap={2}>

                      <Panel.Title>{entry.position}</Panel.Title>

                      <Text variant="sm">

                        <span className="font-medium text-text-primary">

                          {entry.company}

                        </span>{' '}

                        · {entry.duration}

                      </Text>

                    </Stack>

                  </Panel.Header>

                  <Panel.Content>

                    <Stack gap={6}>

                      <Text variant="base">{entry.description}</Text>



                      <Stack gap={2}>

                        <Text variant="sm">Tech stack</Text>

                        <Cluster gap={2}>

                          {entry.techStack.map((tech) => (

                            <Badge key={tech} size="sm" variant="neutral">

                              {tech}

                            </Badge>

                          ))}

                        </Cluster>

                      </Stack>



                      <Stack gap={2}>

                        <Text variant="sm">Key achievements</Text>

                        <Stack as="ul" gap={2}>

                          {entry.achievements.map((achievement) => (

                            <li key={achievement}>

                              <Text variant="sm">{achievement}</Text>

                            </li>

                          ))}

                        </Stack>

                      </Stack>

                    </Stack>

                  </Panel.Content>

                </Panel>

              </li>

            ))}

          </ol>

        </Stack>

      </Container>

    </Section>

  );

}

