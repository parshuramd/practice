/// <reference types="cypress" />

context('Code Coverage', () => {
  const coverageFixture = 'coverage-summary.json'
  const thresholds = {
    statements: 80,
    branches: 80,
    functions: 80,
    lines: 80,
  }

  it('ensures project-wide coverage meets the minimum thresholds', () => {
    cy.fixture(coverageFixture).then((summary) => {
      const totals = summary.total

      Object.entries(thresholds).forEach(([metric, minimum]) => {
        expect(
          totals[metric].pct,
          `${metric} coverage (${totals[metric].pct}%)`
        ).to.be.gte(minimum)
      })
    })
  })

  it('validates that each file respects the branch coverage threshold', () => {
    cy.fixture(coverageFixture).then((summary) => {
      const branchThreshold = thresholds.branches

      const offenders = Object.entries(summary)
        .filter(([fileName]) => fileName !== 'total')
        .filter(([, metrics]) => metrics.branches.pct < branchThreshold)
        .map(([fileName, metrics]) => `${fileName} (${metrics.branches.pct}%)`)

      expect(
        offenders,
        'files below the branch coverage threshold'
      ).to.be.empty
    })
  })
})

