import { useEffect } from 'react'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import { Toast } from 'bootstrap'

function Troot () {
  useEffect(() => {
    ensureElementsExist()
    fetchData()

    const submitBtn = document.getElementById('submit-btn')
    if (submitBtn) {
      submitBtn.addEventListener('click', submit)
    }

    const productForm = document.getElementById('product-form')
    if (productForm) {
      productForm.addEventListener('submit', ap)
    }

    const addButtons = document.querySelectorAll('.af')
    addButtons.forEach(button => {
      button.addEventListener('click', function () {
        const food = this.getAttribute('data-food')
        if (food) {
          setfoods(food)
        }
      })
    })
  }, [])

  const toastTrigger = document.getElementById('liveToastBtn')
  const toastLiveExample = document.getElementById('liveToast')

  if (toastTrigger) {
    const toastBootstrap = Toast.getOrCreateInstance(toastLiveExample)
    toastTrigger.addEventListener('click', () => {
      toastBootstrap.show()
    })
  }

  let total = 0
  let data
  let Time = 0
  let fb = true

  let sefarshat = [
    { food: 'pizza', number: 0 },
    { food: 'Pasta', number: 0 },
    { food: 'salad', number: 0 },
    { food: 'burger', number: 0 }
  ]
  let products = []

  function ensureElementsExist () {
    const elements = [
      { id: 'pa', defaultDisplay: 'none' },
      { id: 'b', defaultDisplay: 'none' },
      { id: 'pi', defaultDisplay: 'none' },
      { id: 's', defaultDisplay: 'none' },
      { id: 'bap', defaultDisplay: 'none' },
      { id: 'ban', defaultDisplay: 'none' },
      { id: 'pb', defaultDisplay: 'none' },
      { id: 'sc', defaultDisplay: 'block' },
      { id: 'alert-d', defaultDisplay: 'none' },
      { id: 'alert-p', defaultDisplay: 'none' },
      { id: 'alert-s', defaultDisplay: 'none' },
      { id: 'alert-w', defaultDisplay: 'none' }
    ]

    elements.map(item => {
      let element = document.getElementById(item.id)
      if (!element) {
        element = document.createElement('div')
        element.id = item.id
        element.style.display = item.defaultDisplay
        document.body.appendChild(element)
      }
    })
  }
  function setElementDisplay (id, displayValue) {
    const element = document.getElementById(id)
    if (element) {
      element.style.display = displayValue
    } else {
      console.warn(`Element with id '${id}' not found`)
    }
  }

  function setElementHTML (id, html) {
    const element = document.getElementById(id)
    if (element) {
      element.innerHTML = html
    } else {
      console.warn(`Element with id '${id}' not found`)
    }
  }

  function getElementValue (id) {
    const element = document.getElementById(id)
    return element ? element.value : ''
  }
  async function fetchData () {
    try {
      let response = await fetch('/main.json', {
        method: 'get'
      })
      data = await response.json()
      data.map((item, index) => {
        document.getElementById(`name${index}`).innerText = item.Name
        document.getElementById(`in${index}`).innerText = item.Ingredients
        document.getElementById(`cost${index}`).innerText = item.Cost + ' تومان'
      })
    } catch (error) {
      console.log('خطا در دریافت داده:', error)
    }
  }

  function setfoods (food) {
    setElementDisplay('pa', 'block')
    setElementDisplay('b', 'block')
    setElementDisplay('pi', 'block')
    setElementDisplay('s', 'block')
    setElementDisplay('bap', 'inline-block')
    setElementDisplay('ban', 'inline-block')
    setElementDisplay('pb', 'flex')

    if (food == 'pizza') {
      sefarshat[0].number++
      setElementHTML(
        'pi',
        `${
          sefarshat[0].number
        } عدد پیتزا مارگاریتا &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ${
          sefarshat[0].number * parseInt(data[2].Cost)
        } تومان`
      )
    } else if (food == 'burger') {
      sefarshat[3].number++
      setElementHTML(
        'b',
        `${
          sefarshat[3].number
        } عدد برگر دوبل &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ${
          sefarshat[3].number * parseInt(data[1].Cost)
        } تومان`
      )
    } else if (food == 'salad') {
      sefarshat[2].number++
      setElementHTML(
        's',
        `${
          sefarshat[2].number
        } عدد سالاد سزار &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ${
          sefarshat[2].number * parseInt(data[3].Cost)
        } تومان`
      )
    } else if (food == 'pasta') {
      sefarshat[1].number++
      setElementHTML(
        'pa',
        `${
          sefarshat[1].number
        } عدد پاستا آلفردو &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ${
          sefarshat[1].number * parseInt(data[0].Cost)
        } تومان`
      )
    } else {
      let found = false
      products.map(item => {
        if (food == item.MName) {
          let sefarshatIndex = -1
          for (let i = 4; i < sefarshat.length; i++) {
            if (sefarshat[i].food === item.MName) {
              sefarshatIndex = i
              break
            }
          }

          if (sefarshatIndex === -1) {
            sefarshat.push({ food: item.MName, number: 1 })
            sefarshatIndex = sefarshat.length - 1
          } else {
            sefarshat[sefarshatIndex].number++
          }

          // let pr = sefarshat[sefarshatIndex].number * item.Price;
          // let te = sefarshat[sefarshatIndex].number;

          let customProductsHTML = ''
          for (let i = 4; i < sefarshat.length; i++) {
            const customProduct = sefarshat[i]
            const productInfo = products.find(
              p => p.MName === customProduct.food
            )
            if (productInfo && customProduct.number > 0) {
              customProductsHTML += `${customProduct.number} عدد ${
                productInfo.Name
              } &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ${
                customProduct.number * productInfo.Price
              } تومان<br>`
            }
          }

          setElementHTML('ban', customProductsHTML)
          // setElementHTML('bap', `${pr} تومان`);
          found = true
        }
      })

      if (!found) {
        console.error('محصول یافت نشد:', food)
      }
    }

    total = 0

    total += sefarshat[0].number * parseInt(data[2].Cost)
    total += sefarshat[1].number * parseInt(data[0].Cost)
    total += sefarshat[2].number * parseInt(data[3].Cost)
    total += sefarshat[3].number * parseInt(data[1].Cost)
    for (let i = 4; i < sefarshat.length; i++) {
      const product = sefarshat[i]
      const productInfo = products.find(p => p.MName === product.food)
      if (productInfo) {
        total += product.number * productInfo.Price
      }
    }

    // if (fb) {
    //   total = total * 0.9
    // }

    const scElement = document.getElementById('sc')
    if (scElement) {
      scElement.innerHTML = `مجموع: ${total} تومان`
      scElement.style.color = 'black'
      scElement.style.fontSize = '18px'
    }
  }

  function submit () {
    let hasItems = false

    for (let i = 0; i < 4; i++) {
      if (sefarshat[i].number > 0) {
        hasItems = true
        break
      }
    }

    if (!hasItems) {
      for (let i = 4; i < sefarshat.length; i++) {
        if (sefarshat[i].number > 0) {
          hasItems = true
          break
        }
      }
    }

    if (!hasItems) {
      setElementDisplay('alert-d', 'flex')
      setTimeout(() => {
        setElementDisplay('alert-d', 'none')
      }, 2000)
      return
    } else {
      Time = 0
      Time += sefarshat[0].number * parseInt(data[2].time)
      Time += sefarshat[1].number * parseInt(data[0].time)
      Time += sefarshat[3].number * parseInt(data[1].time)
      Time += sefarshat[2].number * parseInt(data[3].time)

      for (let i = 4; i < sefarshat.length; i++) {
        Time += sefarshat[i].number * 10
      }

      if (fb == true) {
        let tc = prompt('کد تخفیف را وارد کنید')
        if (tc == 'Food10darsad') {
          total = total * 0.9
          confirm(`قیمت آخر خریدات شما ${total}`)
          fb = false
        } else {
          alert('کد تخفیف اشتباه است !')
          fb = false
        }
      }

      setElementDisplay('alert-p', 'flex')
      setTimeout(() => {
        setElementDisplay('alert-p', 'none')
        setElementDisplay('alert-s', 'flex')
        setElementHTML('status', `سفارش شما تا ${Time} دقیقه آماده می شود`)
      }, 2000)
      setTimeout(() => {
        setElementDisplay('alert-s', 'none')
        setElementHTML('sc', 'سبد شما خالی است')

        const scElement = document.getElementById('sc')
        if (scElement) {
          scElement.style.fontSize = '14px'
          scElement.style.color = 'rgb(82, 79, 79)'
        }

        setElementHTML('pa', '')
        setElementDisplay('pa', 'none')
        setElementHTML('s', '')
        setElementDisplay('s', 'none')
        setElementHTML('b', '')
        setElementDisplay('b', 'none')
        setElementHTML('pi', '')
        setElementDisplay('pi', 'none')
        setElementDisplay('bap', 'none')
        setElementDisplay('ban', 'none')
        setElementDisplay('pb', 'none')
        setElementHTML('bap', '')
        setElementHTML('ban', '')
        setElementHTML('pb', '')

        for (let i = 0; i < sefarshat.length; i++) {
          sefarshat[i].number = 0
        }

        Time = 0
      }, 4000)
    }
  }

  function ap (event) {
    if (event) event.preventDefault()

    let n = getElementValue('na')
    let p = getElementValue('p')
    let d = getElementValue('d')
    let i = getElementValue('i')
    let m = getElementValue('m')

    if (n == '' || p == '' || d == '' || i == '' || m == '' || isNaN(p)) {
      document.getElementById('alert-w').style.display = 'flex'
      setTimeout(() => {
        document.getElementById('alert-w').style.display = 'none'
      }, 2000)
    } else {
      products.push({
        Name: n,
        Price: parseInt(p),
        Description: d,
        image: i,
        MName: m
      })

      sefarshat.push({ food: m, number: 0 })

      let div = document.createElement('div')
      div.innerHTML = `<div class="mah"><div class="g"><img src="${i}" height="160px" width="160px" style="border-radius: 10px;"><h6 style="margin-bottom: 12px;" id="name0">${n}</h6><h6 style="font-size: 12px; color: rgb(141, 140, 140); margin-bottom: 12px;" id="in0">${d}</h6><h6 id="cost0">${parseInt(
        p
      )} تومان</h6><button class="af" style="font-size: 11px; padding-right: 10px; padding-left: 10px; padding-top: 5px; padding-bottom: 5px; border-radius: 10px; background-color: white; font-weight: bold;" onclick="setfoods('${m}')">افزودن به سبد</button></div></div>`

      const mainElement = document.getElementById('main')
      if (mainElement) {
        mainElement.appendChild(div)
      }

      const naElement = document.getElementById('na')
      const pElement = document.getElementById('p')
      const dElement = document.getElementById('d')
      const iElement = document.getElementById('i')
      const mElement = document.getElementById('m')

      if (naElement) naElement.value = ''
      if (pElement) pElement.value = ''
      if (dElement) dElement.value = ''
      if (iElement) iElement.value = ''
      if (mElement) mElement.value = ''
    }
  }

  window.setfoods = setfoods
  window.submit = submit
  window.ap = ap

  return (
    <>
      <div id='nav-sna'>
        <h1 id='title'>Snapp food</h1>
      </div>
      <br />
      <div id='tpop'>
        <button type='button' className='btn btn-primary' id='liveToastBtn'>
          دریافت کد تخفیف
        </button>
        <div className='toast-container position-fixed bottom-0 end-0 p-3'>
          <div
            id='liveToast'
            className='toast'
            role='alert'
            aria-live='assertive'
            aria-atomic='true'
          >
            <div className='toast-header'>
              <img
                src='https://fs.sibapp.net/file/image/application/26d83c9526b047f88a6233f465e35117.png.medium'
                className='rounded me-2'
                height='20px'
              />
              <strong className='me-auto' id='tst'>
                Snapp Food
              </strong>
              <small id='sftp'>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Now
              </small>
              <button
                type='button'
                className='btn-close'
                data-bs-dismiss='toast'
                aria-label='Close'
                id='bft'
              ></button>
            </div>
            <div className='toast-body'>
              کد تخفیف شما Food10darsad است برای اولین خرید شما 10% تخفیف
            </div>
          </div>
        </div>
      </div>
      <h4 id='menu'>منو</h4>
      <div className='px-3 mt-' id='pl'>
        <div id='main'>
          <div className='mah'>
            <div className='g'>
              <img
                src='https://cdn.tarhpik.com/5_Preview/1403/3/24/174831/Photo-without-background-of-a-plate-of-pasta-with-chicken-1000.webp'
                height='160px'
                width='160px'
                className='piip'
              />
              <h6 className='pnip' id='name0'></h6>
              <h6 className='piop' id='in0'></h6>
              <h6 id='cost0'></h6>
              <button className='af' onClick={() => setfoods('pasta')}>
                افزودن به سبد
              </button>
            </div>
          </div>
          <div className='mah'>
            <div className='g'>
              <img
                src='https://www.cook-restaurant.com/wp-content/uploads/2022/12/5-1.jpg'
                height='160px'
                width='160px'
                className='piip'
              />
              <h6 className='pnip' id='name1'></h6>
              <h6 className='piop' id='in1'></h6>
              <h6 id='cost1'></h6>
              <button className='af' onClick={() => setfoods('burger')}>
                افزودن به سبد
              </button>
            </div>
          </div>
          <div className='mah'>
            <div className='g'>
              <img
                src='https://foodcourtbesatmall.com/wp-content/uploads/2019/03/new-pizza1-2.jpg'
                height='160px'
                width='160px'
                className='piip'
              />
              <h6 className='pnip' id='name2'></h6>
              <h6 className='piop' id='in2'></h6>
              <h6 id='cost2'></h6>
              <button className='af' onClick={() => setfoods('pizza')}>
                افزودن به سبد
              </button>
            </div>
          </div>
          <div className='mah'>
            <div className='g'>
              <img
                src='https://static2.fararu.com/servev2/NWY1N2Mvh1M0/5Uwvb7W7Zm0,/file.png'
                height='160px'
                width='160px'
                className='piip'
              />
              <h6 className='pnip' id='name3'></h6>
              <h6 className='piop' id='in3'></h6>
              <h6 id='cost3'></h6>
              <button className='af' onClick={() => setfoods('salad')}>
                افزودن به سبد
              </button>
            </div>
          </div>
        </div>
      </div>
      <h4 id='sbkhh'>سبد خرید</h4>
      <div className='py-3 pe-3' id='loop'>
        <span id='pa' className='tmpop'></span>
        <span id='b' className='tmpop'></span>
        <span id='pi' className='tmpop'></span>
        <span id='s' className='tmpop'></span>
        <div id='pb'>
          <span id='ban'></span>
          {/*  <span id="bap" style="font-size: 18px; color: black; display: none; margin-right: 200px;"></span> */}
        </div>
        <span id='sc'>سبد شما خالی است</span>
      </div>
      <button className='af' onClick={() => submit()} id='ssb'>
        ثبت سفارش
      </button>
      <div className='alert alert-primary mx-5 mt-3' id='alert-p'>
        <span id='aps'>درحال پردازش اطلاعات و آماده سازی اطلاعات</span>
        <img
          src='Pulse@1x-1.0s-200px-200px.gif'
          height='48px'
          width='48px'
        />
      </div>
      <div className='alert alert-success mx-5 mt-3' id='alert-s'>
        <span id='status'></span>
        <img
          src='https://cdn-icons-png.flaticon.com/512/327/327597.png'
          height='35px'
          width='35px'
          id='asi'
        />
      </div>
      <div className='alert alert-danger mx-5 mt-3' id='alert-d'>
        <span id='adsfp'>
          لطفا غذایی انتخاب کنید و بعد دکمه ثبت سفارش را کلیک کنید
        </span>
      </div>
      <div
        className='modal fade'
        id='exampleModal'
        tabIndex='-1'
        aria-labelledby='exampleModalLabel'
        aria-hidden='true'
      >
        <div className='modal-dialog'>
          <div className='modal-content'>
            <div className='modal-header'>
              <h1 className='modal-title fs-5' id='exampleModalLabel'>
                اضافه کردن محصول
              </h1>
              <button
                type='button'
                className='btn-close'
                data-bs-dismiss='modal'
                aria-label='Close'
                id='bcfm'
              ></button>
            </div>
            <div className='modal-body'>
              <div id='adimb'>
                <form className='border border-2' id='product-form'>
                  <label id='lfe'>اضافه کردن محصول</label>
                  <input
                    type='text'
                    className='form-control'
                    placeholder='اسم محصول'
                    id='na'
                    autoComplete='off'
                  />
                  <input
                    type='text'
                    className='form-control'
                    placeholder='قیمت محصول'
                    id='p'
                    autoComplete='off'
                  />
                  <input
                    type='text'
                    className='form-control'
                    placeholder='اجزای محصول'
                    id='d'
                    autoComplete='off'
                  />
                  <input
                    type='text'
                    className='form-control'
                    placeholder='آدرس عکس محصول'
                    id='i'
                    autoComplete='off'
                  />
                  <input
                    type='text'
                    className='form-control'
                    placeholder='اسم مستعار'
                    id='m'
                    title='اسم اولیه محصول به انگلیسی'
                    autoComplete='off'
                  />
                  <button
                    className='btn btn-success'
                    onClick={() => ap()}
                    data-bs-dismiss='modal'
                    id='boep'
                  >
                    اضافه کردن محصول
                  </button>
                </form>
              </div>
            </div>
            <div className='modal-footer'>
              <button
                type='button'
                className='btn btn-secondary'
                data-bs-dismiss='modal'
              >
                بستن
              </button>
            </div>
          </div>
        </div>
      </div>
      <div id='abfom'>
        <button
          type='button'
          className='btn btn-primary'
          data-bs-toggle='modal'
          data-bs-target='#exampleModal'
          id='tbid'
        >
          اضافه کردن محصول
        </button>
      </div>
      <br />
      <br />
      <div className='alert alert-warning mx-5 mt-3' id='alert-w'>
        <span id='awsfe'>لطفا مقدار مناسبی را وارد فیلد های بالا کنید</span>
      </div>
    </>
  )
}

export default Troot
