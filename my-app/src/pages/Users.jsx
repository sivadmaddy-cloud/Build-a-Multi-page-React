import { Link } from "react-router-dom";

const users = [
  {
    id: 1,
    name: "John Doe",
    role: "Frontend Developer",
    email: "john@example.com",
    phone: "+1 234 567 890",
    image: "data:image/webp;base64,UklGRv4WAABXRUJQVlA4IPIWAAAQbwCdASrsAOwAPp1KnkslpCKxpxY6gjATiWVtuaSuxrtvbR0l9eL20EGuB7IH+M3nhqud8Zvb57tBXiPBDtJ9vP7jxh8LD0vg7/Ra4bIV60XfI/gfUP8uv2N/up7H37Xs7S3VmncWsFSfEd/wJeYcdopJJ47Aedfti1fRVV6Gb84e6tsC+/ZND2U644D4Vp4KeVfTnw9zKOeXLDvCrbZMJkfK87iokpZqf53jMwtrBgF0Y3NR2xe/4aRPOlmGyOUQ1yndDotVg4KaU9Xd9VlY3dWuGrt7m0y2FEBad+WfOoL1ZV/CjtlE/TN1IZ5PPH8s6iPgT5xk6E2t3qjaNoBIjB9EnALBAXCgDK6zQMxq1EGjKp0IGWIYo8KyZtTMAKcRK/C2VMwMP3+oreaDEoFln+4cp8BHwuYrJp7f3iLyUjY2EiO/tDQM5zqFmzIi9FMCnPrEKqA5anf51X9i/c+Bh0Psonz0pRSiwjyVghrScdP0qvdzq0+ZHOboPMLyF8yVbMN5gXcMZSMPir3WPcVazWXA2xP4Mw/8Hlv2VB/xkK/9KkG8rLOMZ9y0bDBvF/8t5JmkHpD7Ho7wNqlX3/bI6vZGCX20d8hPu3KQ7jH8cqMrzaEAaf29cfQR+W0gdao+UJzCPvwZtPWXvxjPSGBjflSz3V9MGcd2dN/fX9OfUG6obBdXgDvILzS0EGMNpRN/bIlErv1XM42ktIRPRjvizBSvAdKmWA1XjB9hIyHzNKgs3Hbp35dqpqFnv9dn/if5m6IOfqYw+tRUG6Ucv070Oi7LH+zyZJEOmkkXPhKLfx8BpslTiW5fopAtEAhHk6wPhC4Pl641exzie6rul07Y+j9TfRgDcG/MZgenxBcZRPrSTEq8Zf6bciBMoThoxvXpP6qxlcnFRMw7RdDzo43V2m1IqbV4o+H1THNnIbKtybsKQ/TxFRDbAdh8bX1QK5gWvA1A7XapvudSOBQsGnx4EzqPL0o9El45tqXecqxv6yi76071fcV4uGqK6yc29KUCifM0ytib0u5am23jlrE4rwhqMLuDW4BNtYgKswuALlF9HxR4JmX0FCxxfA7UNsATJqrcwB1B5YYGSSJGN4V34alVR7TWrOabQ24vaD88gVs6JxijK33S1cJFgoNceThQZ5ewqjdT9KJyhdlk5oJdoOOWPA3H+uuZBJ6vXt4h6AAA/vuWuLgERvw6Ay1XR4bln32LowlKiyvMY+/9jygQSYBK/B4AKaXKjaX48IAIj8M86T7DG0XdsdqOW7ZHGTaQ+36+g1tUPYdU+fwfRbgG0XTHXz8D7ta/0229WCWO5eKt4TY4xhrhMRJ3Zlnpc7pXwltGEblSuywiItiV+VAHKzk4AvMvCqXUMCdwGNrHSujYk9CHxlV3405tdbXSaUn0rnxrg+0W/GoNhPmg82XBfA2Dm1XpzkV3Ty9Nb5koja285lFglcwhVlusdJl8NXf3hYqkJoszlc30+PTotWuY7EZF1VhpSeg7LZhdowZzDo9ZjY4o+GqwJ+5h4tJkStbgx12i1Cy7D3P14YzA+TIYyaey4XF/b/BtXjEvrhdJ+5aXa5hABTZ9SWGTFSd/MDZvO+DhxATKePB9oZ3yWTmdwUx3XItOksai9nkCap72xVLju2W0bT1y0ev+3PFJv94FLAyRvV40Vd8pYx4QPo9gDwYiw3mR8nzWJqfNibRsX+5aq6zadzQi4HY6m/jWi6ZQzBeDBMYHKe+7sOf8/Yj2KzAVWC7u7NxEA2kx2h0Ie5ncNRntJI/iSOFpyYx0WimZhSpKZg7ZzjJNJtRkc/aW0nWf8+x8qPs7wvnIgDpluV+3g4RKDrAfSEiLnWC8fYnKc1kuSFwSJi+f3XgeGHMcdffk3vGhjOxxgiuZkw10sVqnAYig3EOPbtXGtEZOgxzEQIZCR3E97krNceXYD8SSqGocVrENSXV56c5cUumaVgv6NAufnBL0HAPx0F+cdSNecR6n3316lK1u4xaFtJtASLm10+3PPLkTdIotgMVhFfXYZztC8oQXalDFqA9zCP3M0SY5Cvpe95gc865w0/wb1Xn4bEQvSm4MFIE2qMzxos9QYkVtqj2n3xAThqCptMDTwZ4sQIIefahvelY5bkyaeXLs66QAnOna5ldvyOnfxx9y9w/vDOR+B/h9kOSibHbXrnSlyrDK5Oaiqd+9iNRisSBpaFfwm52HeYqcQ9iM0F+iYbDRPfHse9qG2Qu6ZP+hOOrnb1AywEHvQUrXsLq3yoWJBoSuIS3YZ8P/wzZd5WEKfiAZNBgMe7JWKPsTVPgu7X3LSa7MIJKWTULs3NraAXpQkEU9WwmKhAtRyqRebmryK+wd4a+b57sHIiGa+o5kSHbwtT0XnC3kqugiIPip+gQ3CemD4cI6btxEGilA06ECjyc0UI8BeXpIrcgqdvWM4CwBnpXOCwnwnFJy3yCbLi29zfIHYcxpXNzhLksQ/SjCwIZtEZ4+hQrm12UjHEYw/B3wjkZowwM/4m590oxD8eqDxXdii8hS2moNjYUHPWCDiE0WXOn0u+tbLX5UdePYtHhhHpSaMyqaivuceJGZQLbzO0PCljNYZHAq0SR3uFX0cEnwoM8BuBHhLUX/ZQkBwKdRYZ315yLPZamrbT0I6z1Tovl+j5nVKtRtE6PF6COuDOnE4rNFHTt3A3xUDjubxXhpGNAYjsaeTMt4c4gp4nGzQlmR9adyPAGxZ5ShhBRNaQ8fp3ukZ1ddv8Spww7TYO2iQRtkE4vXiFjrLcptNwEuM5+0aHNs7eIE5oAbSMEya4fOgwyeGU4ftqlAF2w3cg4HnD38Rwof1WhCYuUPf/cyW8nrN9qFdreEJreyqftiRiDywqbT9itNGjg+4VKyXVW+F7/Pk7BLSC0hPtvmNAvV2WiK2Igrmp6Xkta4B9N1mSTWSKphPkXB6+uwPekxBRjx8qJaPfGjAFF4H1VBEVGnS3RJ5ThWrQ6NNFwHHr9iEkjkwtGhp2cbN5f2i03NWFs/j+qDnT0mMEYnIrCBOiJicI4aqAPm9lUyM6qbImFnB/+1eYZcmINWrUx3KEkEECpUL8pus9um8wC65P35Eb5A1hoEbmewlbkeokBDsgo7fI3jPSkLOXKoICgJdfqWeL8AVMRVx3Uy5mCzrq2mEExmt+iAryoadYqU024DfBHdAXOh1UfbHl8Ji1ngZp+SQEVDlEhINVxfeMet2ycPE1AuyKefaTK9xrfsVuVFrDUDC0kAG9FlZvuQDX6nqx3WWrfJZ9WT0K+YRF+8u5YS/KeLrIAx37oF/o+o++FbJF+WCJab9fRg8haOhfrJR2Tr2BVXDQS4SL2Z7sXqJbvXeLx1CxkpbHk3na0cMF/oD0UfDGlQfKp1huLISmvP4fJxENROtHWPsrJrx8a84e7vBMnp2aLnxrrdbTu4xZ7ZYs5U2o/7u+ZqFChdakbcU7U/ihRVNBR3kjTOHJlYawoPQ8gxkLLM1c6NMpk+BO5J9zOdSqyjPq9r3LlVpOonR0S1hHATjjQ4qh87231oHBAuQN5rmB9YlLSNqMS0JF1kr8FeT9quYed47e8qvbEQPHXFu8pFrAXtECEm7targQwgM5XSqp83giLe2HNJOWcBLUvzhR1Vbt092haihKCPnoc9IyEPzm1JGj2WTHnSV73S3Ho7sbJYx5UQsfZI8RPPLU9Ea4gB18IBWBd5dPoFrfSs2m0odwCJfkbdOpUG7s/Q40/6XpKVAFleMmI5sQjjVJALuxC/Ub603nc3grdHFQUK+qsKsCfvNOijdcm3eytY6bXAr3PYe4KOqtE1i6sF0oimtl1YP5MrmEEO7aEZ5TH5vqY7aomOHTs2dZpx3Z2+IM/Q3aYrEEc+6KKaa5uDeBMko74AfLw8QVtCdlGcO+D2DDYghBIHrgll5fxynD1ahHJrK1EGuMBCj0h1qcmgrxrCCqyCtLfGwg5bho2AdSkMBUt0jQoU4c3hwsQLrhJxAOcVSgfwb4TOOQP7PgcdUBcwO7iw/PIy7LU3YuTGtTHTyB/M1E4lul2LgXpCAD7QAMESDXbMYuBkzYBeABuGgnt3yBCNl0dYUDUXpW07QypEOdfdQYyeMi9o22422x98/pl18h4YTvjgWyhswARNwCxf8mFUMpKAd6jB7MCgr3ib58FBZVltGU+lP3gaZyRNonyT3IjQ4gc0a5VYxiNNzi8k33NBZIKKvQnrBcCLbHQinHnyoYTfUmqYvnFxDZ6/+fGG2TdNS0Sk+i4YkQJO1VJFqbRG0sivTr125xlOWCli6fituL2T1NtRnJpw3oN+i2mKOdHtDaul8118tJa29Mb8KMEUDaAb77i24A+fpAaUheJLD34pU9lrCoxOS4euhfZ7JwqJt1RWVckChjV0Vdfc9t2LQbasj1+hRN9dfWNEaYWLdQf+n6EjPdAAFU61KCwpdI0PiT9teRAFoMbaNuE+mqL9kNFBtIc+bmJFyg2rlAFclv3+jz9iS8xucG10KBcKMMF4w6GGZs7sTDqlMKWDnN/SOnfFDOXOwDmlhJUFb08EMg5AZDHDOuH09Dd12+dXnlopcg64FF4TRdPspvAwjN3VK3iXmmFNQL5oS/5KburwArGOck5xUXTOogepSyzu4ev3E7JhfP3PjEdVQ8MkcbfuY3geGywyMMU5OgrITk+IBbkT+PZLRlNQoZYniEhmGYvQSlo9AsZyu1ronLWt2FHhvWqpDVpo2+C40yFuiEAYmqIBKZwHRcl1auAhrqNMx+Gi2bNOH6mRaa/KSXJPpHnbbdwppgiKabNJv1S3wRXlbkeTYsvXWCx6vSoQVdFRKk6Pgeo14d07BnRBEXZ5xhTL6yrIeL/Scg51VHO/EVOR0P2BqaSBd0Iq3Sh3ODANYHdzYS+QkZtSyM4aaCurn9Ykm9ycA4AGsEOIuKK0VHltrmGF2W/jXikEwdR/7k/vAC4km2fYJhOqi79o6QGISpqLOP0qLrJQbHZPoHu8BmZ01yTNcm6e0Td2bsMgxCjvONN58ahKQopmfOqk24po3MkTxKM0+ijKoO3krpqvEP7ZM6Kk5MD0WiI4gPzHFgW4oKNMPCcvb4a5sq59AxtNeiBYBO/nYKfrD0/0AbDXHHhIiDek+WczWwmmQpPL4YB7jc+s0HJRsP5VLfDbVNHDPjrmjWiZ3mBwRsnn+4W5CRPbMIRGNOlMBvuXpD+fzkhqTB/t9tUT/veS+7HJuiZIaYlsyRjpKke+kxE7S8Yw0oyX5SO6MfdPH2g/n0Aext2yPyUGcjbmoOdjvXAxEAOWVGnaS7Bl1PZozFpTXyeG8L7Ta2DLepAl7jG9dYj6Xdd6h2zT9Crfpz+sXuqoceB7lk0fluTA8fSUU2OPzrLGgmMpjgu96cB0fsAXHeXyWtLH/BrGyE9VRU/Wk68s9mLCGa1mtHvzTIwyrZ+LTUtwLmFRa/HrhvmFvqpzn/J1hsmLOVTXCnxf1Xkrhk5qj9mNxEO/koOXRlztzuN8IMLaZxjDPLfz3+fVGnOuuoAgT9oM7qHG51a4Lxu8aeP3iNvG1uazlFb5LVtQUY7BQYn6Cle7ksM1IXLEe/0gV3o/A6UiPxmwVMcpiRetxv9o6fpLQVpQyzDG+dsabpNSPWjzwhC+t+Jfnsh400WfxNLGjIjc0PdviLrhgDymVkG5ISMNIDabmkbKIKx/w014Q6IER8NEDFF0B926TwzCs0ZLKh4tMc+GaBDA2lJkwDPwHGq8QR445TivPKNQxboCm7+KkG0m1uJif6CsOus9UG3wdE8GGW3wRybl+P/ZhAqHyGZY7gAV/DCskzuSiBYueThGIkhmEBS6JXzP5MKEZJgpJOxxBV8e6KCtuc2La7mJZvhARjpE03vdJd1zXKmdrQcKOLr/MYyhObAOVTkGw4/+N2ah8w9zoQ+E799dxfQRJdHJyn9mqdUnbdOr7OnO/SYgmmfqMt5o1Aji6Ykn8515FrYBaorlmT0ILZZOgOe+Qxq9km+d3UNBdU/VPUuOumKOSvTC9ZISEg+dzM5IMjR/e3DwQ1ZYq8aEuYSAfWtwDBUfxZ+8AKWRGOCttTwJsy0aMPJ/IyCRkTTq9jZXhHM9cTPEOdFyLKaHXU2bdltuFzn6XzlTJ9IMXcHtYI9UQUPMThZGAW/uFZFOFVQksMKiKjxa/lK8KprhhbSNPAOlt5LS2lQtO+zQVO7wPWq8NgO0fCMFuw9am4vP2xCRwO4j6pk5Sox3pHHmZi6HDWzjBxIYkuXgtQRRCd1m0AetswY2h7P4LSBBoy3i8F2pEwh0iS9K5MxCFwUxPwRC5tbaaEgJQGaGnTNXnjt9hkj/h84yJ4+qEANd3P/3GdZ8WeVb09Rf4D5sbNEFFWzB75eE0gXawatRXToBq4b3Vl9U+VsbcUi6NZTbqyZa8m/tqkC0aEFcK29Z5B5gUfvuAMht84XA0OzhSPBb6lS9zUx/Ma8cDcp9hCEsgn7MLlmIAn3+1fXvekEqkUz94dJN3XAHNCtNXd6AYwIKqCLWNHQpqCCuPR5hzjWyKisBtncOPS/PqPbD1/BrQR8l3DBa89obsbxSog3AQBiCJRlM2yN3ybJDzqW2+vl16ZWLx8FTP7CE0gBtHNc4W9bHMP1RE3aMXQZ6algjTF8twuzhL/5X9/oEE4Ncmhz88sJUzH528wbAOhHQVAJ3DqfTarwCkTS2JrKGerimS62GD99ylQlccoD2vywtz5EkmREVCJXDIWbpmay2L1a+4RR9/ZzqecTcIV4Q2sZikEhIOUK3NDAPJ6QB9RL0uM20g0m9RpGYgYMzY6hDT8cgxw7QcGk3Nya7XZ0KdbONkYtXjK5Fz/V8XvRU3XYMgiTe28kavKm1hz6qo07tPAwYKzKTjzoPDHHGZ+k55nIag3AeeqXknLRw/o/vNj6EW0hTiB952n+Z42GgfI6Hs7DHoUjyYL5oYxUDbUKCrnBjOg+/55FrmYA/JPZkYdg3dOcC718OHREW10m1AY1CBG3rYATEg44UBqUrFxCgNcreQGWQHA5vURh4Wtt2Gyfm/i8F4ssxBKAA4Dk9SMnS2r7cA1K+80r5iowvOO2ltv+U0GA6BTxnCgjRfBLldq6t5KiG1whIpTi/hAnWGXd1lDIALgbulfo9tsbhSCY7Ii/mMeg/TkMjKByIHtCiv/c1mLBpe2ulpUld+YMjTcfdNBeKrMz8vdx+vyVagbvRt+Fu+q0SlgfTsqx09e5nB6XeWUWd2dCohHJCQfPL2R4Zm1cBrqB+ifYhLgE37bJxz2NM2zHj/MoMRrtY6wujgzKMzCEqdv2bsc1nr9+jztG65enKqD//zYckkP+kPYILNa4qiCWfDjW5yHer+qV1Hm+ncmkSZWNn+QWuOXJxSr9BZXvkw70WoUf8Phx0w4qdAZvHyfLb8+yGwLus9e6XV6Bp8MyY5eiAV+4JwWZRfxGIMpR8XYepmiTp4+8zeIPuKIvIAxn4/+wqJ/WCwuuMMVXe46ONo2sbHNqXokwoD1GAKV4ads494Oqq4jROWbbHZBL8PYiBgQsUo5VsQDnhIbxXf1adDdaalbUPaAk7EVoyJ+eV5NAeH3MJLJYKy/iNokHOAFAxydh7Mn7KKsVrpE8f6UnHZX4GkO1PtFdooSVNPz+9xAM5exwNg5u9i0xjlfOTIzbVhj0IHOs9tZm05PfqULxmaOSeQzv/4LGV8rquW9gQvHnBDONhcj3WG6Al0G6e3MQwEeaGD0oqTe3K0YFn7M97utMzB4z+WCmB+zm/DuXSkpU3XvXmZC/zfQD2RB3UgmYgohlK05woz9+wAHryZ7PAorQm6S8iJ6AAAAA=",
  },
  {
    id: 2,
    name: "Jane Smith",
    role: "Backend Developer",
    email: "jane@example.com",
    phone: "+1 987 654 321",
    image: "https://tse1.mm.bing.net/th/id/OIP.r53gKxIKJQ6veJIpAloGfAHaGc?pid=ImgDet&w=187&h=162&c=7&dpr=1.3&o=7&rm=3",
  },
  {
    id: 3,
    name: "Alex Johnson",
    role: "UI/UX Designer",
    email: "alex@example.com",
    phone: "+1 555 111 222",
    image: "https://th.bing.com/th/id/OIP.kf9TvsuxepBOhAV4cTHEoAHaHa?w=182&h=181&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3", 
  },
  {
id: 4,
    name: "Emily Brown",
    role: "Product Manager",
    email: "emily@example.com",
    phone: "+1 555 222 333",
    image: "https://th.bing.com/th/id/OIP.KL3gQOEVyVyQ11UBSUBrkgHaE7?w=273&h=182&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
  },
  {
    id: 5,
      name: "Michael Lee",
      role: "DevOps Engineer",
      email: "michael@example.com",
      phone: "+1 555 333 444",
    image: "https://th.bing.com/th/id/OIP.J7x1qGgCkWPsGAga-K7T9AHaE7?w=248&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
  },
  {
    id: 6,
    name: "Sophia Wilson",
    role: "QA Engineer",
    email: "sophia@example.com",
    phone: "+1 555 444 555",
    image: "https://th.bing.com/th/id/OIP.1hUtrx3OZW0xjoI49wGt_wHaHa?w=197&h=197&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
  },
  
];

export default function Users() {
  return (
    <div className="p-5">
      <h1 className="text-4xl font-bold mb-8">Our Team</h1>

      <div className="grid md:grid-cols-3 gap-5 justify-center">
        {users.map((user) => (
          <div
            key={user.id}
            className="bg-white rounded-xl shadow-lg overflow-hidden hover:scale-105 transition justify-between items-center"
          >
            <img
              src={user.image}
              alt={user.name}
              className="w-full h-64  overflow-hidden  rounded-t-xl"
            />

            <div className="p-6 justify-center ">
              <h2 className="text-2xl font-semibold ">{user.name}</h2>
              <p className="text-gray-600 mb-2">{user.role}</p>
              <p className="text-sm text-gray-500">📧{user.email}</p>
              <p className="text-sm text-gray-500 mb-4">📞{user.phone}</p>

              <Link
                to={`/user/${user.id}`}
                className="inline-block mt-2 text-blue-600 font-medium hover:solid "
              >
                View Profile →
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
