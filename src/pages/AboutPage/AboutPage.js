import { Card, SimpleGrid, Text, Title, ThemeIcon } from '@mantine/core'
import Chicago from '../../components/Chicago/Chicago.js'
import './AboutPage.css'
import { aboutValues } from '../../data.js'



function AboutPage() {
  return (
    <>
      <section className="about-hero" aria-label="About page hero">
        <div className="about-hero-container">
          <h1 className="about-hero-title">About Little Lemon</h1>
          <p className="about-hero-text">
            Discover the story behind Chicago's most beloved Mediterranean restaurant.
          </p>
        </div>
      </section>

      <Chicago />

      <section className="about-values" aria-labelledby="values-heading">
        <div className="about-values-container">
          <h2 id="values-heading" className="about-values-title">Our Values</h2>

          <SimpleGrid cols={{ base: 1, md: 3 }} spacing="xl">
            {aboutValues.map((value) => {
              const Icon = value.icon

              return (
                <Card
                  key={value.title}
                  shadow="sm"
                  radius="xl"
                  padding="xl"
                  withBorder
                  className="about-value-card-mantine"
                >
                  <ThemeIcon
                    size={56}
                    radius="xl"
                    variant="light"
                    className="about-value-theme-icon"
                  >
                    <Icon size={28} stroke={1.8} />
                  </ThemeIcon>

                  <Title order={3} mt="md" className="about-value-card-title">
                    {value.title}
                  </Title>

                  <Text mt="sm" className="about-value-card-text">
                    {value.description}
                  </Text>
                </Card>
              )
            })}
          </SimpleGrid>
        </div>
      </section>
    </>
  )
}

export default AboutPage