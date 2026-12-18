((H) => {
  const jobs = [
    ['08:00','Xử lý công văn khẩn','Từ công văn của phường đến bản báo cáo Word.',[
      ['Đọc yêu cầu của phường','Công văn 88 yêu cầu báo cáo trước 16 giờ về bán trú tại hai cơ sở, tình trạng bếp và nhu cầu phòng học lớp 1.','Ai cần nhận báo cáo?', ['UBND phường','Tổ chuyên môn'],0,'Tổ chuyên môn có thể cung cấp số liệu, nhưng phường là nơi yêu cầu báo cáo.'],
      ['Kiểm tra bản nháp','Cơ sở 1 có 978 suất, cơ sở 2 có 470 suất. Bản nháp ghi: “Cả trường có 1.540 suất ăn trong ngày.”','Thầy cô sẽ giữ số nào?', ['1.540 suất','1.448 suất'],1,'1.540 là sĩ số toàn trường. Hãy cộng 978 và 470 để tính số suất.'],
      ['Nhận báo cáo Word mẫu','Bản dự thảo gửi UBND phường ghi 1.448 suất ăn. Mở Word, chọn Lưu dưới dạng để tạo bản riêng. Kiểm tra số liệu bếp, phòng học và các mục còn thiếu trước khi trình ký.','Tải báo cáo Word','./resources/module-3/mau/Bao-cao-01.docx']]],
    ['10:00','Kiểm tra suất ăn bán trú','Đọc bảng Excel và chọn cơ sở cần kiểm tra trước.',[
      ['So sánh hai cơ sở','Trích bảng Excel · Số lượt chênh lệch trong tuần<table><tr><th>Cơ sở 1</th><th>Cơ sở 2</th></tr><tr><td>2 lượt</td><td>14 lượt</td></tr></table>','Nên kiểm tra nơi nào trước?', ['Cơ sở 1','Cơ sở 2'],1,'Cơ sở 2 có 14 lượt chênh lệch, nhiều hơn cơ sở 1.'],
      ['Chọn cách xử lý','Hai cơ sở có tổng cộng 16 lượt chênh lệch trong tuần. Chưa có biên bản xác minh nguyên nhân.','Thầy cô giao việc gì?', ['Đối chiếu sổ báo ăn với phiếu giao nhận','Kết luận thất thoát 16 suất hôm nay'],0,'Số liệu tính theo tuần, không phải một ngày. Chênh lệch chưa chứng minh thất thoát.'],
      ['Giao việc cho tổ bán trú','Đề nghị tổ bán trú kiểm tra cơ sở 2 trước. Đối chiếu sổ báo ăn, phiếu giao nhận và danh sách nghỉ theo từng ngày. Báo cáo các chênh lệch chưa giải thích được.','Xem bảng hai cơ sở','#module-3/dashboard']]],
    ['14:00','Thực hành Google Antigravity','Mở hồ sơ trên máy, tìm sai số và tạo phiếu giao việc A4.']
  ];
  const projects = [
    ['Văn bản, báo cáo khẩn và công tác Đảng','Đọc công văn 02 và số liệu 03 của năm tổ khối. Lập bảng yêu cầu, hạn nộp, số liệu còn thiếu và dự thảo báo cáo khẩn. Không trộn hồ sơ Đảng.','So hạn và nơi nhận với công văn 02. Đối chiếu từng tổ với bảng 03, không coi ô trống là số 0.','Bao-cao.docx'],
    ['Bán trú, dinh dưỡng và thu chi','Đối chiếu tháng 11 trong sổ suất ăn 01 và bảng thu chi 02. Lập bảng các khoản cần kiểm tra, ghi phép tính và chứng từ cần hỏi thêm.','Kiểm tra cùng tháng, cùng đơn vị. Tính lại một dòng và phân biệt chênh lệch với kết luận thất thoát.','Doi-chieu.xlsx'],
    ['Phụ huynh, Zalo và an toàn dữ liệu','Đọc tình huống 01 và bảng phân quyền 03. Soạn tin cảnh báo cuộc gọi giả mạo dưới 90 từ cho phụ huynh. Tách hướng dẫn nội bộ ra riêng.','Đọc đoạn gửi phụ huynh: không có danh tính trẻ, số riêng hay đường dẫn lạ. Không tự đặt số điện thoại trường.','Canh-bao.docx'],
    ['Chuyên môn, dự giờ và học bạ','Đọc bảng 02 lớp 4A1. Chọn ba mã học sinh đầu, soạn nhận xét ngắn gồm minh chứng, điều cần luyện và cách hỗ trợ.','Đối chiếu từng mã với dòng gốc. Bỏ nhận định thiếu minh chứng hoặc so sánh các em với nhau.','Nhan-xet.docx'],
    ['Đội ngũ và phân công giáo viên','Đọc bảng phân công 03. Chỉ ra các việc chồng chéo, đề xuất một đầu mối chịu trách nhiệm cho từng việc và người phối hợp.','So bảng cũ với đề xuất. Mỗi việc có một người chịu trách nhiệm cuối cùng; không tự thêm tên hoặc coi đề xuất là quyết định.','Phan-cong.xlsx'],
    ['Bảng điều hành và đề án chuyển đổi số','Đọc bảng dữ liệu 02 và khung đề án 04. Đề xuất ba ưu tiên cho 30 ngày tới, mỗi việc có số liệu gốc, người phụ trách dự kiến và cách đo.','Đối chiếu ba số liệu với bảng 02. Phân biệt hiện trạng với mục tiêu đề xuất; không tự gán kết quả đã đạt.','Ke-hoach.docx']
  ];
  function workshop(root, step) {
    const titles=['Chọn Project','Cấp quyền cho Thư ký và chọn mô hình','Hỏi, ra lệnh (prompt)','Đọc kết quả và tiếp tục'];
    const index=Number(location.hash.match(/^#viec\/3\/[1-4]\/([1-6])$/)?.[1] || 1)-1;
    const [name,task,check,file]=projects[index];
    const url=n=>`#viec/3/${n}/${index+1}`;
    const label=`Khối 0${index+1}`;
    const prompts=[
      `Bạn là Thư ký số toàn năng của Hiệu trưởng Tiểu học. Đọc AGENTS.md và liệt kê tài liệu trong 01_DAU_VAO. Với ${label} – ${name}, bạn sẽ dùng tệp nào và vì sao? Chỉ trả lời trong chat, chưa ghi tệp.`,
      `${task} Nêu tên tệp và vị trí làm căn cứ. Nếu không đọc được tệp hoặc thiếu dữ liệu, hãy hỏi tôi. Trình nháp trong chat, không sửa nguồn, không ký hay gửi.`,
      `Kiểm tra lại bản nháp: ${check} Chỉ ra chỗ cần sửa và trình lại trong cuộc trò chuyện. Chưa tạo tệp.`,
      `Tôi duyệt nội dung vừa kiểm tra. Chỉ tạo 03_KET_QUA/${file}, trình bày rõ để in A4. Giữ nguyên đầu vào, không ghi đè, không tạo bản phụ. Đọc lại và báo đường dẫn. Nếu không tạo được đúng định dạng, hãy nói rõ và đưa nội dung để tôi tự lưu.`
    ];
    const copy=(n,text)=>`<blockquote>${prompts[n]}</blockquote><button data-copy="${n}">${text}</button><div role="status"></div>`;
    const pages=[
      `<p>Chọn một khối để làm trên máy tính. Nếu đã có thư mục, thầy cô không cần tải lại.</p>
       <label for="project"><b>Khối công việc</b></label><select id="project">${projects.map(([title],i)=>`<option value="${i+1}" ${i===index?'selected':''}>0${i+1} · ${title}</option>`).join('')}</select>
       <div class="trail"><a class="go" download href="${H.projectDownloads[index]}">Tải ${label} (ZIP)</a><a download href="./resources/demo-tro-ly-so/DEMO_TRO_LY_SO_TIEU_HOC_FULL.zip">Tải trọn bộ 6 khối (ZIP)</a></div>
       <ol><li>Trong <b>Tải xuống</b>, nhấp phải tệp ZIP → <b>Extract All / Giải nén tất cả</b>. Trên Mac, nhấp đúp.</li><li>Mở <a href="https://antigravity.google/" target="_blank" rel="noopener">Google Antigravity</a> trên máy. Ở <b>Projects</b>, chọn thêm thư mục trên máy. Nếu dùng bản IDE, chọn <b>File → Open Folder</b>.</li><li>Chọn thư mục <b>KHOI_0${index+1}…</b> chứa <b>01_DAU_VAO</b> và <b>03_KET_QUA</b>. Nếu tải cả bộ, mở thư mục con này, không chọn cả bộ.</li><li>Chọn <b>New Conversation</b> trong dự án vừa mở. Giữ trang hướng dẫn bên cạnh.</li></ol>`,
      `<ol><li><b>Kiểm tra dự án:</b> nhìn tên thư mục trong Antigravity. Phải là KHOI_0${index+1}…, không phải cả ổ đĩa hoặc thư mục Tải xuống.</li><li><b>Cấp quyền:</b> tìm mục quyền ở ô trò chuyện. Nếu có, chọn <b>Request Review</b> (hỏi trước khi thực hiện). Yêu cầu cấp quyền có thể chỉ hiện sau khi gửi câu lệnh.</li><li>Khi được hỏi, đọc tên tệp và thao tác. Chỉ cho đọc dữ liệu mẫu của khối này. Chỉ đồng ý ghi vào <b>03_KET_QUA</b> sau khi duyệt. Từ chối nếu yêu cầu xóa, truy cập ngoài dự án hoặc chạy lệnh chưa hiểu.</li><li><b>Chọn mô hình:</b> nhìn tên mô hình dưới ô nhập. <strong>Dùng bản miễn phí (Free): giữ nguyên mặc định.</strong> Nếu có nhiều lựa chọn, bấm tên mô hình và chọn theo hướng dẫn của giảng viên. Không cần nâng cấp.</li></ol>`,
      `<p>Prompt là lời giao việc. Gửi từng câu trong <b>cùng một cuộc trò chuyện Antigravity</b>. Bấm Sao chép → chuyển sang ứng dụng → Ctrl + V (Mac: ⌘ + V) → bấm mũi tên gửi.</p><h2>Hỏi trước để kiểm tra thư mục</h2>${copy(0,'Sao chép câu hỏi')}<p>Chờ trả lời và so tên tệp với 01_DAU_VAO. Nếu sai, quay lại bước 1. Nếu đúng, thêm yêu cầu của riêng thầy cô vào câu sau rồi gửi.</p><h2>Giao việc</h2>${copy(1,'Sao chép câu lệnh')}`,
      `<p><b>Mở tệp gốc để đối chiếu.</b> ${check}</p><h2>Nếu chưa đúng</h2><p>Trong cuộc trò chuyện cũ, nêu chỗ sai hoặc dùng câu sau. Đọc lại bản đã sửa trước khi duyệt.</p>${copy(2,'Sao chép yêu cầu sửa')}<h2>Khi đã đúng</h2>${copy(3,'Sao chép lệnh tạo sản phẩm')}<p>Mở <b>03_KET_QUA → ${file}</b> trên máy, kiểm tra nội dung và xem trước khi in. Nếu chỉ thấy lời trả lời, hỏi: “Bạn đã lưu ở đâu? Nếu chưa lưu, hãy nói rõ.”</p><p>Muốn sửa tiếp? Nêu đúng chỗ cần sửa, yêu cầu cập nhật chính tệp đó, không tạo bản mới. Khi đổi khối, mở đúng Project và tạo cuộc trò chuyện mới.</p>`
    ];
    root.innerHTML=`<h1>Thực hành Google Antigravity</h1><nav class="guide" aria-label="Bốn bước thực hành">${titles.map((t,i)=>`<a href="${url(i+1)}" ${i+1===step?'aria-current="step"':''}>${i+1}. ${t}</a>`).join('')}</nav>
      <article>${step>1?`<div class="caption">${label} · ${name}</div>`:''}<h2>Bước ${step}. ${titles[step-1]}</h2>${pages[step-1]}
      <div class="trail">${step>1?`<a href="${url(step-1)}">← Bước trước</a>`:''}<a class="go" href="${url(step===4?1:step+1)}">${step===4?'Chọn khối khác':'Sang bước '+(step+1)} →</a></div></article>`;
    if(step===1) root.querySelector('#project').onchange=e=>{location.hash='viec/3/1/'+e.target.value;};
    root.querySelectorAll('[data-copy]').forEach(btn=>btn.onclick=async()=>{
      const status=btn.nextElementSibling;
      try{await navigator.clipboard.writeText(prompts[btn.dataset.copy]);status.textContent='Đã sao chép. Dán vào ô trò chuyện Antigravity.';}
      catch{const range=document.createRange();range.selectNodeContents(btn.previousElementSibling);const sel=window.getSelection();sel.removeAllRanges();sel.addRange(range);status.textContent='Nhấn Ctrl + C hoặc nhấn giữ đoạn đã chọn → Sao chép.';}
    });
    if(step===1) root.insertAdjacentHTML('beforeend',`<details><summary>Kho tài liệu và thực hành nâng cao</summary><div class="shelf">${[['#viec/1/1','Xử lý công văn khẩn'],['#viec/2/1','Kiểm tra suất ăn bán trú'],['#huong-dan','8 bài cho người mới'],['#primary-lab','6 bài LAB Tiểu học'],['#module-3','Module 3 và NotebookLM'],['#module-3/dashboard','Bảng số liệu hai cơ sở'],['#module-3/builder','Xưởng tạo trợ lý'],['#demo-zip','6 bộ thực hành ZIP'],['#assistant','Trợ lý Hiệu trưởng'],['#catalog','Chương trình 8 buổi'],['#portfolio','Minh chứng'],['#profile','Hồ sơ học viên'],['./resources/module-3/mau/So-tay.pdf','Sổ tay PDF'],['./resources/index.html','Kho biểu mẫu'],['#kho','Bàn học đầy đủ']].map(([url,name])=>`<a href="${url}">${name}</a>`).join('')}</div></details>`);
  }
  H.day = (root, match) => {
    root.className='workday';
    if(!match) return workshop(root,1);
    const job=+match[1], step=+match[2];
    if(job===3) return workshop(root,step);
    const [time,title,,steps]=jobs[job-1];
    const [head,body,action,options,correct,hint]=steps[step-1];
    root.innerHTML=`<a href="#home">← Trang chủ</a><article><div class="caption">${time} · Bước ${step}/3</div><h1>${head}</h1><p>${body}</p>
      ${step<3?`<h2>${action}</h2>${options.map((o,k)=>`<button data-answer="${k}">${o}</button>`).join('')}<div role="status"></div>`:
      `<a class="go" href="${options}">${action} →</a>`}
      </article><div class="trail">${step>1?`<a href="#viec/${job}/${step-1}">← Bước trước</a>`:''}${step===3?`<a href="${job===3?'#home':`#viec/${job+1}/1`}">${job===3?'Về trang chủ':'Việc tiếp theo →'}</a>`:'Tình huống giả lập'}</div>`;
    const status = root.querySelector('[role=status]');
    root.querySelectorAll('[data-answer]').forEach(b=>b.onclick=()=>{
      const k=Number(b.dataset.answer);
      if(k!==correct){status.textContent=hint+' Thầy cô chọn lại nhé.';return;}
      location.hash=`viec/${job}/${step+1}`;
    });
  };
})(window.Hub);
