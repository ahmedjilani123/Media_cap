const cds = require('@sap/cds')

const { GET, POST, expect, axios } = cds.test (__dirname+'/..')
axios.defaults.auth = { username: 'alice', password: '' }

describe('OData APIs', () => {

  it('serves MediaService.Media', async () => {
    const { data } = await GET `/odata/v4/media/MediaService.Media ${{ params: { $select: 'ID,content' } }}`
    expect(data.value).to.containSubset([
      {"ID":"18326961-5695-4c61-a4ba-195823215cda"},
    ])
  })

})
