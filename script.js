
let db = [{ name: "Philippine", have: "Bike", want: "Laptop", phone: "0789173591", loc: "Library" }];
let activeUser = ""; 

function showTab(id, btn) {
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    document.querySelectorAll('nav button').forEach(b => b.classList.remove('active'));
    document.getElementById(id).classList.add('active');
    btn.classList.add('active');
}

function saveOffer() {
    let fields = ['name', 'phone', 'loc', 'have', 'want'].reduce((acc, f) => ({ ...acc, [f]: document.getElementById(f).value.trim() }), {});
    
    if (!fields.name || !fields.phone || !fields.loc) return alert("Please fill in all identity fields.");
    if (fields.have === fields.want) return alert("You cannot trade an item for itself!");

    db.push(fields);
    activeUser = fields.name; 

    ['name', 'phone', 'loc'].forEach(f => document.getElementById(f).value = ''); // clear fields
    switchDashboard(document.getElementById('btn-dash'));
}


function findMatch(item) {
    return db.find(o => item.name.toLowerCase() !== o.name.toLowerCase() && item.have === o.want && item.want === o.have);
}

function switchDashboard(btn) {
    if (!activeUser) return alert("Your dashboard is empty");

    let myItems = db.filter(i => i.name.toLowerCase() === activeUser.toLowerCase());
    
    document.getElementById('dashGrid').innerHTML = myItems.map(i => {
        let match = findMatch(i);
        return `
            <div class="card" style="border-left: 4px solid ${match ? '#28a745' : '#ffc107'}">
                <span class="status ${match ? 'matched' : 'pending'}">${match ? 'Matched' : 'Pending'}</span>
                <h3>My Order</h3>
                <p style="color:#cbd5e1; margin-top:8px;">Swapping a <b>${i.have}</b> for a <b>${i.want}</b></p>
                ${match ? `
                    <div class="contact-box">
                        <p style="color: #28a745; font-weight: bold;">Matched with ${match.name}</p>
                        <p>📱 <b>Phone:</b> ${match.phone} |  <b>Meet at:</b> ${match.loc}</p>
                    </div>
                ` : ''}
            </div>
        `;
    }).join('') || "<p style='color:#64748b;'>No items found.</p>";

    showTab('dash', btn);
}

function goToPool(btn) {
    let others = db.filter(i => i.name.toLowerCase() !== activeUser.toLowerCase());
    
    document.getElementById('poolGrid').innerHTML = others.map(i => `
        <div class="card">
            <h3 style="color:#a5a6df;">👤 Trader: ${i.name}</h3>
            <p style="color:#cbd5e1; margin-top:8px;">Offering a <b>${i.have}</b> for a <b>${i.want}</b></p>
            <p style="color:#9aa0a6; font-size:13px; margin-top:6px;">📍 Location: ${i.loc}</p>
        </div>
    `).join('') || "<p style='color:#64748b;'>No open listings available.</p>";

    showTab('pool', btn);
}
