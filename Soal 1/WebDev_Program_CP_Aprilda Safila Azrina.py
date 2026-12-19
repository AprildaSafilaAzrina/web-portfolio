# Membaca jumlah khusus uji (t) dari input pertama
t = int(input())

# Melakukan perulangan sebanyak t kali untuk memeriksa setiap string
for _ in range(t):
    # Mengambil input string s dan menghapus spasi di awal/akhir
    s = input().strip()

    # Menghitung kemunculan karakter 'G' dan 'C' daLam string
    count_g = s.count('G')
    count_c = s.count('C')

    # Memesiksa syarat valid: jumlah 'G' sama dengan 'C' dan tidak mengandung "GDG"
    if count_g == count_c and "DGD" not in s:
        print("VALID")
    else:
        print("TIDAK VALID") 