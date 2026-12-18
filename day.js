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
  function workshop(root, step) {
    const pages = [
      ['Mở hồ sơ trong Antigravity',`<p>Dùng máy tính có Internet. Trang này chỉ hướng dẫn; thầy cô sẽ làm việc trong ứng dụng Google Antigravity.</p>
      <a class="go" download href="./resources/Thu-ky-Antigravity.zip">Tải hồ sơ thực hành ZIP</a>
      <ol><li>Mở Tải xuống. Nhấp phải tệp vừa tải → <b>Extract All / Giải nén tất cả</b>. Trên Mac, nhấp đúp.</li>
      <li>Mở Google Antigravity. Trong <b>Projects</b> bên trái, chọn thêm dự án từ thư mục trên máy. Nếu dùng bản IDE, chọn <b>File → Open Folder</b>.</li>
      <li>Chọn đúng thư mục <b>ThuKy</b> chứa 01_DAU_VAO, 02_MAU và 03_KET_QUA. Không mở cả thư mục Tải xuống hoặc hồ sơ trường.</li>
      <li>Chọn <b>New Conversation</b> (cuộc trò chuyện mới) trong dự án ThuKy. Giữ trang này mở bên cạnh.</li></ol>
      <details><summary>Chưa có ứng dụng hoặc chỉ có điện thoại?</summary><p>Trên máy tính được phép cài, vào <a href="https://antigravity.google/" target="_blank" rel="noopener">trang Google Antigravity</a>, chọn Download cho hệ điều hành của mình, mở bộ cài rồi đăng nhập bằng tài khoản được phép. Nếu máy bị giới hạn, làm theo cặp với người đã cài; dùng điện thoại đọc hướng dẫn.</p></details>`, 'Sang phần đọc hồ sơ'],
      ['Tìm lỗi trong bản dự thảo',`<p>Trong ô trò chuyện của Antigravity, gõ <b>@</b>, tìm <b>Du-thao.txt</b> rồi chọn tệp. Gõ tiếp câu dưới đây và bấm gửi.</p>
      <blockquote>Đọc AGENTS.md và cả ba tệp trong 01_DAU_VAO. Nêu tên từng tệp, tính số suất báo ăn và số đã giao. Dự thảo sai ở đâu? Cho tôi xem phép tính, chưa sửa hay tạo tệp.</blockquote>
      <details><summary>Không tìm thấy tệp?</summary><p>Kiểm tra tên dự án ThuKy và xem đã giải nén chưa. Nếu không có danh sách @, gửi nguyên câu trên. Nếu trợ lý không đọc được hai sổ, dừng lại và chọn lại đúng thư mục.</p></details>
      <details><summary>Đã nhận trả lời? Mở để đối chiếu</summary><p>1.540 là sĩ số. Báo ăn: 978 + 470 = 1.448. Đã giao: 978 + 468 = 1.446. Chênh 2 suất ở cơ sở 2 trong ngày, chưa rõ nguyên nhân. Nếu AI trả lời khác, yêu cầu trích lại từng dòng của hai sổ.</p></details>
      <h2>Tự giao việc bằng lời của mình</h2><p>Trong cùng cuộc trò chuyện, yêu cầu soạn nháp phiếu theo mẫu cho tổ bán trú. Tự chọn giờ nộp trước 16 giờ và nêu minh chứng cần nhận. Chưa cho tạo tệp.</p>
      <details><summary>Gợi ý khi chưa biết viết</summary><p>Soạn nháp theo 02_MAU/Khung.html. Giao tổ bán trú đối chiếu cơ sở 2 trước, nộp bảng đối chiếu và phiếu giao nhận trước 15 giờ hôm nay. Chỉ trình nội dung ở đây.</p></details>`, 'Sang phần duyệt và in'],
      ['Tạo phiếu và sửa ngay trên máy',`<p>So lại hai sổ, giờ nộp và người nhận. Nếu sai, nói rõ chỗ cần sửa. Khi bản nháp đã đúng, gửi trong cùng cuộc trò chuyện:</p>
      <blockquote>Tôi duyệt. Hãy tạo duy nhất 03_KET_QUA/Phieu.html theo 02_MAU/Khung.html, giữ bố cục A4. Không chạy lệnh, không sửa nguồn. Đọc lại và báo đường dẫn.</blockquote>
      <p>Nếu có yêu cầu cấp quyền, chỉ chấp thuận việc ghi đúng phiếu trên. Không cần cài thêm phần mềm hay mở rộng quyền.</p>
      <ol><li>Mở thư mục <b>ThuKy → 03_KET_QUA</b> trên máy. Nhấp đúp <b>Phieu.html</b> để đọc trong trình duyệt.</li><li>Quay lại Antigravity. Tự chọn giờ khác trước 16 giờ và yêu cầu đổi hạn ngay trong tệp vừa tạo, không tạo bản mới.</li><li>Tải lại phiếu bằng Ctrl + R. Kiểm tra giờ đã đổi và thư mục chỉ có một phiếu. Bấm <b>Ctrl + P → A4 → Lưu dưới dạng PDF</b> nếu cần nộp bài. Trên Mac dùng Command thay Ctrl.</li></ol>
      <details><summary>Không thấy sản phẩm?</summary><p>Hỏi: “Bạn đã ghi tệp hay chỉ trả lời trong chat? Kiểm tra lại đường dẫn trong dự án ThuKy.” Nếu máy không cho ghi, nhờ giảng viên hỗ trợ, không cấp quyền toàn máy.</p></details>`, 'Về trang chủ']
    ];
    const [title,body,next]=pages[step-1];
    root.innerHTML=`<a href="#home">← Ba việc trong ngày</a><article><div class="caption">Google Antigravity · Bước ${step}/3 · Dữ liệu giả lập</div><h1>${title}</h1>${body}</article><div class="trail">${step>1?`<a href="#viec/3/${step-1}">← Bước trước</a>`:''}<a href="${step===3?'#home':'#viec/3/'+(step+1)}">${next} →</a></div>`;
  }
  H.day = (root, match) => {
    root.className='workday';
    if(!match){
      root.innerHTML=`<div class="caption">Sổ tay Hiệu trưởng Tiểu học</div><h1>Một ngày làm việc cùng Thư ký số</h1>
        <p>Thầy cô mới làm quen? Hãy bắt đầu từ việc lúc 8 giờ.</p>
        <div class="agenda">${jobs.map(([time,title,goal],i)=>`<section><time>${time}</time><div><h2>${title}</h2>${goal}</div><a class="go" href="#viec/${i+1}/1" aria-label="Bắt đầu: ${title}">Bắt đầu →</a></section>`).join('')}</div>
        <details><summary>Kho tài liệu và thực hành nâng cao</summary><div class="shelf">${[['#huong-dan','8 bài cho người mới'],['#primary-lab','6 bài LAB Tiểu học'],['#module-3','Module 3 và NotebookLM'],['#module-3/dashboard','Bảng số liệu hai cơ sở'],['#module-3/builder','Xưởng tạo trợ lý'],['#demo-zip','6 bộ thực hành ZIP'],['#assistant','Trợ lý Hiệu trưởng'],['#catalog','Chương trình 8 buổi'],['#portfolio','Minh chứng'],['#profile','Hồ sơ học viên'],['./resources/module-3/mau/So-tay.pdf','Sổ tay PDF'],['./resources/index.html','Kho biểu mẫu'],['#kho','Bàn học đầy đủ']].map(([url,name])=>`<a href="${url}">${name}</a>`).join('')}</div></details>`;
      return;
    }
    const job=+match[1], step=+match[2];
    if(job===3) return workshop(root,step);
    const [time,title,,steps]=jobs[job-1];
    const [head,body,action,options,correct,hint]=steps[step-1];
    root.innerHTML=`<a href="#home">← Ba việc trong ngày</a><article><div class="caption">${time} · Bước ${step}/3</div><h1>${head}</h1><p>${body}</p>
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
