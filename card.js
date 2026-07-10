let parent = document.getElementById('parent');
let image = document.getElementById('bg-img');
let season = prompt(`Which season ou like most?
  Select:
  summer
  winter
  autumn
  spring
  `)?.toLowerCase();

  // console.log(season.toLowerCase());
// console.log(season.toUpperCase());

if (season === 'summer') {
  // image.src = https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSg6Fti6To2xNiyCd30Oj9O1VG7GV-QbrLV4Rhiypkp4g&s=10
parent.innerHTML = `

 <img id="bg-img" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQtuzvvVh_c9fJPqH2wO8-mk0hYcScKYoZmVtTRSdPJbg&s=10" alt="bg image">

 <div class="product-card">
      <div class="badge">Hot</div>
      <div class="product-tumb">
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTxdJOulvoFEuL2ldIpbPAgBRFz1-xiVdi7EkCbWsFMpw&s=10"
          alt="summer">
      </div>
      <div class="product-details">
        <span class="product-catagory">Summer Season</span>
        <h4><a href="">Summer - Vibe</a></h4>
        <p>.</p>
            <button class="buy-btn">Summer View</button>
          </div>
        </div>
      </div>
    </div>

`


}else if (season === 'winter') {

parent.innerHTML = `

 <img id="bg-img" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQWO5SEoghoLWbhTa4026u2shGWaTBgtG5Iy9veFc1KwA&s=10" alt="bg image">

 <div class="product-card">
      <div class="badge">Cold</div>
      <div class="product-tumb">
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQWGeCrskbBNLwVwEBCPovGWvyhoIBZM6W4scLD_d5uSA&s=10"
          alt="winter">
      </div>
      <div class="product-details">
        <span class="product-catagory">Winter Season</span>
        <h4><a href="">Winter Magic</a></h4>
        <p>Winter is a beautiful and serene season that wraps nature in a cozy blanket of crisp, chilly winds, bringing families closer together around the comfort of a warm fire.</p>
            <button class="buy-btn"> Winter Glow</button>
          </div>
        </div>
      </div>
    </div>

`


}else if (season === 'autumn') {

parent.innerHTML = `

 <img id="bg-img" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTOrIHUOAR8qbLnvAI8bjUvCoWUtuqOEIkDODs4ljKRZw&s=10" alt="bg image">

 <div class="product-card">
      <div class="badge">fall</div>
      <div class="product-tumb">
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRzx07o874r2WL55pJPnyhwKODdlHSkCNdbkXMQFZ46xA&s=10"
          alt="autumn">
      </div>
      <div class="product-details">
        <span class="product-catagory">Autumn Season</span>
        <h4><a href="">The Magic of Fall</a></h4>
        <p> Autumn is a beautiful season of change, known as nature’s transition. The world becomes colorful with vibrant orange and golden leaves. With a crisp, cool breeze, it brings a peaceful and cozy feeling before winter arrives.</p>
            <button class="buy-btn"> Golden Autumn</button>
          </div>
        </div>
      </div>
    </div>

`
}else if (season === 'spring') {

parent.innerHTML = `
 <img id="bg-img" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSNC0FS0pOK1phNt5uz26j-i7xNtGizDI5ZslV3HOO-OQ&s=10" alt="bg image">

 <div class="product-card">
      <div class="badge">Warm</div>
      <div class="product-tumb">
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRPp-UuXSfIMuT0NfzmOa17e2z1WnTila1lnCM5loUahg&s=10"
          alt="autumn">
      </div>
      <div class="product-details">
        <span class="product-catagory">Autumn Season</span>
        <h4><a href="">The Blooming Season</a></h4>
        <p> "Spring is a beautiful season. It dressing trees in fresh green leaves and filling fields with colorful blooming flowers. The pleasant breeze and cheerful birds create a joyful atmosphere that brings happiness everywhere.</p>
            <button class="buy-btn"> Spring Awakening</button>
        </div>
        </div>
      </div>
    </div>

`

    }else{
  parent.innerHTML = `

 <img id="bg-img" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR8WmsXO6Nb2bRB7dxWgsFWgBmGBwpZnc5JUvzkteW-2w&s=10">
 <div class="product-card">
      <div class="badge">OOPs</div>
      <div class="product-tumb">
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTcs0Y0K9VsFsZf6fCkP77TEJEk66Xr5Hew8iTKxjf6lg&s=10">
      
    </div>

`

    }