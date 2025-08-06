const naverLoginButton = document.querySelector('#naver')
const userImage = document.querySelector('img')
const userName = document.querySelector('#user_name')
const logoutButton = document.querySelector('#logout_button')

const redirectURI = "http://127.0.0.1:5500"

let naverClientId = ''
let naverClientSecret = ""
const naverSecret = 'it_is_me'
let naverAccessToken = ''

function renderUserInfo(imgURL, name) {
  userImage.src = imgURL
  userName.textContent = name
}

  const updateNaverEnv = async () => {
    if (naverClientId) { return }
    const response = await axios.get("http://localhost:3000/naver/env")
    if (!response || !response.data) { console.error("---- ERROR OCCURRED: Fail to get api key") }
    naverClientId = response.data.naverClientId
    naverClientSecret = response.data.naverClientSecret
  }

naverLoginButton.onclick = async () => {
  await updateNaverEnv()
  location.href = `https://nid.naver.com/oauth2.0/authorize?client_id=${naverClientId}&response_type=code&redirect_uri=${redirectURI}&state=${naverSecret}`
}

window.onload = () => {
  const url = new URL(location.href)
  const urlParams = url.searchParams
  const authorizationCode = urlParams.get('code')

  if (authorizationCode) {
      axios.post('http://localhost:3000/naver/login', { authorizationCode })
        .then(res => {
          naverAccessToken = res.data
          return axios.post('http://localhost:3000/naver/userinfo', {naverAccessToken})
        })
        .then(res => {
          renderUserInfo(res.data.profile_image, res.data.name)
          console.log("네이버 로그인 성공")
        })
  }
}

logoutButton.onclick = () => {
    axios.delete('http://localhost:3000/naver/logout', {
      data : {naverAccessToken}
    })
      .then(res => {
        {
          console.log(res.data)
          renderUserInfo('', '')
    }})
  }
