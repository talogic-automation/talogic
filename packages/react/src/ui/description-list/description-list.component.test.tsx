import { render, screen } from '@testing-library/react'
import { DescriptionItem, DescriptionList } from './description-list.component'

describe('DescriptionList', () => {
  it('pairs each term with its description', () => {
    render(
      <DescriptionList>
        <DescriptionItem term='Status'>Active</DescriptionItem>
        <DescriptionItem term='Owner'>Ana</DescriptionItem>
      </DescriptionList>,
    )

    expect(screen.getAllByRole('term').map((term) => term.textContent)).toEqual(['Status', 'Owner'])
    expect(screen.getAllByRole('definition').map((value) => value.textContent)).toEqual(['Active', 'Ana'])
  })

  it('puts the term above its description when vertical', () => {
    render(<DescriptionList orientation='vertical'><DescriptionItem term='Status'>Active</DescriptionItem></DescriptionList>)

    expect(screen.getByRole('term').parentElement).toHaveClass('flex-col')
  })
})
